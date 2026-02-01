<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;

class MakeEagleproResource extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'make:eaglepro {name} {--generate} {--view}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Create a new Eaglepro resource with Model, Migration, Controller, and React Views';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $name = $this->argument('name');
        $modelName = Str::studly($name);
        $modelVariable = Str::camel($name);
        $pluralModel = Str::plural($modelVariable);
        $pluralModelTitle = Str::of($name)->plural()->title();

        $this->info("Scaffolding resource for: {$modelName}");

        // 1. Generate Model and Migration
        if (File::exists(app_path("Models/{$modelName}.php"))) {
            $this->info("Model {$modelName} already exists. Skipping Model & Migration creation.");
            
            // Extract fields from existing model
            $modelContent = File::get(app_path("Models/{$modelName}.php"));
            if (preg_match('/protected\s+\$fillable\s*=\s*\[(.*?)\];/s', $modelContent, $matches)) {
                $rawFillables = $matches[1];
                if (preg_match_all("/['\"]([^'\"]+)['\"]/", $rawFillables, $matches)) {
                    foreach ($matches[1] as $field) {
                        // Attempt to guess type (default string)
                        $fields[] = ['name' => $field, 'type' => 'string'];
                    }
                }
            }

            // Extract relationships from existing model
            if (preg_match_all('/public\s+function\s+(\w+)\s*\(\)\s*\{\s*return\s+\$this->(belongsTo|hasMany|hasOne)\s*\(\s*(\w+)::class\s*\);/s', $modelContent, $matches, PREG_SET_ORDER)) {
                 foreach ($matches as $match) {
                     // match[1] = method name (e.g. kategori), match[2] = type, match[3] = related model
                     $relationships[] = ['model' => $match[3], 'type' => $match[2]];
                 }
            }

        } else {
            $fields = [];
            if ($this->confirm('Do you want to define fields for the migration/model?', true)) {
                $continue = true;
                while ($continue) {
                    $fieldName = $this->ask('Field Name (e.g. title, price)');
                    if ($fieldName) {
                        $fieldType = $this->anticipate('Field Type', ['string', 'text', 'integer', 'boolean', 'date', 'decimal'], 'string');
                        $fields[] = ['name' => $fieldName, 'type' => $fieldType];
                    }
                    $continue = $this->confirm('Add another field?', true);
                }
            }

            $relationships = [];
            if ($this->confirm('Do you want to define relationships?', false)) {
                $continueRel = true;
                while ($continueRel) {
                    $relatedModel = $this->ask('Related Model Name (e.g. User, Category)');
                    if ($relatedModel) {
                        $type = $this->choice('Relationship Type', ['belongsTo', 'hasMany', 'hasOne'], 0);
                        $relationships[] = ['model' => $relatedModel, 'type' => $type];
                    }
                    $continueRel = $this->confirm('Add another relationship?', false);
                }
            }

            $this->call('make:model', [
                'name' => $modelName,
                '--migration' => true,
            ]);

            if (! empty($fields) || ! empty($relationships)) {
                $this->updateModelFile($modelName, $fields, $relationships);
                $this->updateMigrationFile($modelName, $fields, $relationships);
            }
        }

        if ($this->option('generate')) {
            // 2. Generate Controller
            $this->generateController($modelName, $modelVariable, $fields ?? [], $relationships ?? []);

            // 3. Generate React Views
            $this->generateReactViews($modelName, $modelVariable, $fields ?? [], $relationships ?? []);

            // 4. Update Routes
            $this->updateRoutes($modelName, $pluralModel);

            // 5. Update Sidebar
            $this->updateSidebar($pluralModelTitle, $pluralModel);

            $this->call('wayfinder:generate');

            $this->info("Eaglepro resource {$modelName} generated successfully!");

            $this->info("Running 'npm run build'...");
            $output = null;
            $resultCode = null;
            exec('npm run build', $output, $resultCode);

            if ($resultCode === 0) {
                $this->info('Build successful!');
            } else {
                $this->error("Build failed. Please run 'npm run build' manually.");
            }

            $this->info("Don't forget to run 'php artisan migrate'!");
        }
    }

    protected function generateController($model, $variable, $fields = [], $relationships = [])
    {
        $validationRules = '';
        
        // Rules from fields
        foreach ($fields as $field) {
            $rule = 'required|string|max:255';
            if ($field['type'] === 'integer' || $field['type'] === 'bigInteger') {
                $rule = 'required|integer';
            } elseif ($field['type'] === 'boolean') {
                $rule = 'required|boolean';
            } elseif ($field['type'] === 'text') {
                $rule = 'required|string';
            }
            $validationRules .= "            '{$field['name']}' => '{$rule}',\n";
        }

        // Rules from relationships (belongsTo keys)
        foreach ($relationships as $rel) {
            if ($rel['type'] === 'belongsTo') {
                $fk = Str::snake($rel['model']) . '_id';
                $validationRules .= "            '{$fk}' => 'required|integer',\n";
            }
        }
        
        // Fallback to model regex if fields are empty (e.g. running command without interactive mode but with existing model)
        if (empty($fields) && empty($relationships)) {
             // ... keep existing regex logic or simplified fallback ...
             // For brevity, skipping the regex fallback improvement here as interactive mode is the priority
        }

        $pluralModel = Str::plural($model);
        $pluralVariable = Str::plural($variable);

        // Generate Show Method if --view is present
        $showMethod = '';
        if ($this->option('view')) {
            $showMethod = <<<PHP
    /**
     * Display the specified resource.
     */
    public function show($model $$variable)
    {
        return Inertia::render('{$pluralModel}/Show', [
            'model' => $$variable,
        ]);
    }
PHP;
        }

        $stub = File::get(base_path('stubs/controller.inertia.stub'));
        $content = str_replace(
            ['{{ model }}', '{{ modelVariable }}', '{{ modelPlural }}', '{{ modelPluralVariable }}', '{{ class }}', '{{ validationRules }}', '{{ showMethod }}'],
            [$model, $variable, $pluralModel, $pluralVariable, "{$model}Controller", $validationRules, $showMethod],
            $stub
        );

        $path = app_path("Http/Controllers/{$model}Controller.php");
        File::put($path, $content);
        $this->info("Controller created: {$path}");
    }

    protected function generateReactViews($model, $variable, $fields = [], $relationships = [])
    {
        $pluralModel = Str::plural($model);
        $pluralVariable = Str::plural($variable);
        $folder = resource_path("js/pages/{$pluralModel}");
        if (! File::exists($folder)) {
            File::makeDirectory($folder, 0755, true);
        }

        // Combine fields and belongsTo keys for view generation
        $allFields = $fields;
        foreach ($relationships as $rel) {
            if ($rel['type'] === 'belongsTo') {
                $fk = Str::snake($rel['model']) . '_id';
                $allFields[] = ['name' => $fk, 'type' => 'integer'];
            }
        }

        // Generate Table Headers
        $tableHeaders = '';
        foreach ($allFields as $field) {
            $label = Str::title(str_replace('_', ' ', $field['name']));
            $tableHeaders .= "                                <TableHead>{$label}</TableHead>\n";
        }

        // Generate Table Cells
        $tableCells = '';
        foreach ($allFields as $field) {
            $fieldName = $field['name'];
            $tableCells .= "                                    <TableCell>{item.{$fieldName}}</TableCell>\n";
        }

        // Generate Form Fields
        $formFields = '';
        foreach ($allFields as $field) {
            $fieldName = $field['name'];
            $label = Str::title(str_replace('_', ' ', $fieldName));
            $inputType = $field['type'] === 'integer' || $field['type'] === 'decimal' ? 'number' : 'text';
            
            $formFields .= <<<HTML
                        <div className="space-y-2">
                            <Label htmlFor="{$fieldName}">{$label}</Label>
                            <Input
                                id="{$fieldName}"
                                type="{$inputType}"
                                value={data.{$fieldName}}
                                onChange={(e) => setData('{$fieldName}', e.target.value)}
                                required
                            />
                            {errors.{$fieldName} && <div className="text-sm text-destructive">{errors.{$fieldName}}</div>}
                        </div>

HTML;
        }

        // Generate Form Schema (useForm initial state)
        $formSchema = '';
        foreach ($allFields as $field) {
            $formSchema .= "        {$field['name']}: '',\n";
        }

        // Generate Detail Fields for Show View
        $detailFields = '';
        foreach ($allFields as $field) {
            $fieldName = $field['name'];
            $label = Str::title(str_replace('_', ' ', $fieldName));
            $detailFields .= <<<HTML
                        <div className="space-y-2">
                            <Label>{$label}</Label>
                            <div className="text-sm font-medium">{model.{$fieldName}}</div>
                        </div>

HTML;
        }

        $views = ['Index', 'Create', 'Edit'];
        if ($this->option('view')) {
            $views[] = 'Show';
        }

        // Generate View Button, Import, State, and Dialog for Index
        $viewButton = '';
        $showImport = '';
        $showState = '';
        $showDialog = '';

        if ($this->option('view')) {
            $viewButton = <<<'HTML'
                                        <Button variant="ghost" size="icon" onClick={() => setViewingItem(item)}>
                                            <Eye className="h-4 w-4" />
                                        </Button>
HTML;
            $showImport = "import Show from './Show';";
            $showState = "const [viewingItem, setViewingItem] = useState<{$model} | null>(null);";
            $showDialog = <<<HTML
                    <Dialog open={!!viewingItem} onOpenChange={(open) => !open && setViewingItem(null)}>
                        <DialogContent className="sm:max-w-[600px]">
                            <DialogHeader>
                                <DialogTitle>{$model} Details</DialogTitle>
                                <DialogDescription>
                                    View the details of the {$model}.
                                </DialogDescription>
                            </DialogHeader>
                            {viewingItem && (
                                <Show 
                                    model={viewingItem} 
                                    onClose={() => setViewingItem(null)} 
                                />
                            )}
                        </DialogContent>
                    </Dialog>
HTML;
        }

        foreach ($views as $view) {
            $stubLow = strtolower($view);
            $stub = File::get(base_path("stubs/react.{$stubLow}.stub"));

            $content = str_replace(
                ['{{ model }}', '{{ modelVariable }}', '{{ modelPluralVariable }}', '{{ modelPlural }}', '{{ tableHeaders }}', '{{ tableCells }}', '{{ formFields }}', '{{ formSchema }}', '{{ detailFields }}', '{{ viewButton }}', '{{ showImport }}', '{{ showState }}', '{{ showDialog }}'],
                [$model, $variable, $pluralVariable, $pluralModel, $tableHeaders, $tableCells, $formFields, $formSchema, $detailFields, $viewButton, $showImport, $showState, $showDialog],
                $stub
            );

            $path = "{$folder}/{$view}.tsx";
            File::put($path, $content);
            $this->info("View created: {$path}");
        }
    }

    protected function updateRoutes($model, $plural)
    {
        $routePath = base_path('routes/web.php');
        $lines = file($routePath);
        $newRoute = "Route::resource('{$plural}', App\Http\Controllers\\{$model}Controller::class);";

        if (! Str::contains(File::get($routePath), $newRoute)) {
            File::append($routePath, "\n".$newRoute."\n");
            $this->info('Route added to web.php');
        }
    }

    protected function updateSidebar($title, $href)
    {
        $configPath = resource_path('js/config/nav.ts');
        $content = File::get($configPath);

        if (Str::contains($content, ["href: '/{$href}'", "href: \"/{$href}\""])) {
            $this->info("Sidebar entry for {$title} already exists. Skipping.");

            return;
        }

        $newItem = <<<ITEM
    {
        title: '{$title}',
        href: '/{$href}',
        icon: LayoutGrid, 
    },
ITEM;

        $pattern = '/(export const mainNavItems: NavItem\[\] = \[\s*)([\s\S]*?)(\];)/';

        if (preg_match($pattern, $content)) {
            $replacement = "$1$2    $newItem\n$3";
            $newContent = preg_replace($pattern, $replacement, $content);
            File::put($configPath, $newContent);
            $this->info('Sidebar menu updated.');
        } else {
            $this->warn('Could not parse mainNavItems in nav.ts. Please add menu item manually.');
        }
    }

    protected function updateModelFile($modelName, $fields, $relationships = [])
    {
        $path = app_path("Models/{$modelName}.php");
        if (! File::exists($path)) {
            return;
        }

        $fillable = "";
        if (!empty($fields)) {
            $fillable = "    protected \$fillable = [\n";
            foreach ($fields as $field) {
                $fillable .= "        '{$field['name']}',\n";
            }
            // Add foreign keys to fillable if belongsTo
            foreach ($relationships as $rel) {
                if ($rel['type'] === 'belongsTo') {
                    $fk = Str::snake($rel['model']) . '_id';
                    $fillable .= "        '{$fk}',\n";
                }
            }
            $fillable .= "    ];\n\n";
        }

        // Generate Relationship Methods
        $methods = "";
        foreach ($relationships as $rel) {
            $methodName = Str::camel($rel['model']);
            if (in_array($rel['type'], ['hasMany'])) {
                $methodName = Str::plural($methodName);
            }
            
            $modelClass = $rel['model'];
            $methods .= <<<PHP
    public function {$methodName}()
    {
        return \$this->{$rel['type']}({$modelClass}::class);
    }

PHP;
        }

        $content = File::get($path);

        // Strategy 1: Look for "use HasFactory;"
        if (Str::contains($content, 'use HasFactory;')) {
            $content = str_replace('use HasFactory;', "use HasFactory;\n\n{$fillable}{$methods}", $content);
        }
        // Strategy 2: Look for opening brace of class
        elseif (preg_match('/(class\s+\w+\s+extends\s+Model\s*\{)/', $content, $matches)) {
            $content = str_replace($matches[1], $matches[1]."\n".$fillable.$methods, $content);
        }

        File::put($path, $content);
        $this->info('Model updated with fillable fields and relationships.');
    }

    protected function updateMigrationFile($modelName, $fields, $relationships = [])
    {
        // Find the migration file (it starts with timestamp)
        $files = File::files(database_path('migrations'));
        $tableName = Str::snake(Str::plural($modelName));
        $migrationFile = null;

        foreach ($files as $file) {
            if (Str::contains($file->getFilename(), "_create_{$tableName}_table")) {
                $migrationFile = $file->getPathname();
                break;
            }
        }

        if (! $migrationFile) {
            $this->warn("Migration file not found for {$tableName}.");

            return;
        }

        $schema = '';
        foreach ($fields as $field) {
            $type = $field['type'];
            $name = $field['name'];
            $schema .= "            \$table->{$type}('{$name}');\n";
        }

        foreach ($relationships as $rel) {
            if ($rel['type'] === 'belongsTo') {
                $fk = Str::snake($rel['model']) . '_id';
                $schema .= "            \$table->foreignId('{$fk}')->constrained();\n";
            }
        }

        $content = File::get($migrationFile);
        $content = preg_replace('/(\$table->id\(\);\s*)/', "$1$schema", $content);
        File::put($migrationFile, $content);
        $this->info('Migration file updated with schema.');
    }
}
