# EaglePro Laravel React Kit

A Fresh Installation of Laravel React Starter Kit with a Custom CRUD Resource Generator.

# EaglePro CRUD Resource Generator

A Powerful Custom Artisan Command to accelerate development for **Laravel React Starter Kit**. This tool automates the creation of full CRUD resources with modal-based forms and dynamic routing.

## 📦 Installation

To get started with this starter kit:

```bash
# 1. Clone the repository
git clone https://github.com/Masrockey/EaglePro.git

# 2. Navigate to project directory
cd EaglePro

# 3. Install PHP dependencies
composer install

# 4. Install Node dependencies
npm install

# 5. Setup Environment file
cp .env.example .env

# 6. Generate Application Key
php artisan key:generate

# 7. Run Migrations (Set up your database in .env first)
php artisan migrate

# 8. Build Assets
npm run build

# 9. Start Server
composer run dev
```


## 🚀 Features

-   **Full Stack Scaffolding**: Generates Model, Migration, Controller, and React Pages in one command.
-   **Interactive Definition**: Define Model fields and Relationships (`belongsTo`, `hasMany`) interactively in the terminal.
-   **Smart Types**: Automatically maps field types (e.g., `integer`, `boolean`) to:
    -   Laravel Validation rules (`required|integer`, etc.)
    -   HTML Input types (`type="number"`)
    -   Migration schema definitions
-   **Modal-First UI**: "Create" and "Edit" forms are generated as efficient **Dialog/Modal** components, not separate pages.
-   **Optional Detail View**: The `--view` flag adds a "Show" modal and a "View" button to the index table.
-   **Automatic Wiring**:
    -   Updates `routes/web.php` automatically.
    -   Injects new items into the Sidebar configuration.
-   **Shadcn UI Integration**: Uses standard Shadcn components (Dialog, Button, Input, Table, Card).
-   **Developer Experience**: Automatically runs `npm run build` after generation so changes appear instantly.

## 🛠 Usage

Run the command using Artisan:

```bash
php artisan make:eaglepro {ModelName} --generate
```

### Options

| Option       | Description                                                                 |
| ------------ | --------------------------------------------------------------------------- |
| `--generate` | **Required**. Triggers the generation of files (Controller, Views, etc.).   |
| `--view`     | Optional. Generates a **Show/Detail** modal and adds a View (Eye) icon button. |

### Examples

**Basic CRUD (Index, Create, Edit):**

```bash
php artisan make:eaglepro Category --generate
```

**Full CRUD with Detail View:**

```bash
php artisan make:eaglepro Product --generate --view
```

## 🧩 Generated Structure

When you run the command for a model named `Product`, it creates/updates:

-   **Model**: `app/Models/Product.php` (with `$fillable` and relationships)
-   **Migration**: `database/migrations/xxxx_xx_xx_create_products_table.php`
-   **Controller**: `app/Http/Controllers/ProductController.php` (with validation)
-   **Views**:
    -   `resources/js/pages/Products/Index.tsx` (Main table + Modals)
    -   `resources/js/pages/Products/Create.tsx` (Form component)
    -   `resources/js/pages/Products/Edit.tsx` (Form component)
    -   `resources/js/pages/Products/Show.tsx` (Display component - *only with --view*)
-   **Routes**: Adds resource route to `routes/web.php`
-   **Navigation**: Adds item to `resources/js/config/nav.ts`


