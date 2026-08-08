# Bookstore Management System (.NET 8 Web API + Angular 18)

A full-stack web application designed for a technical assessment to manage a bookstore's inventory. Built using **ASP.NET Core Web API**, **Entity Framework Core**, **SQL Server**, and **Angular** with **Bootstrap 5**.

---

## 🛠️ Technology Stack

### Backend
- **Framework**: ASP.NET Core 8 Web API
- **Language**: C# (.NET 8 SDK)
- **ORM**: Entity Framework Core 8 (`Microsoft.EntityFrameworkCore.SqlServer`)
- **Database**: SQL Server / LocalDB
- **API Documentation**: Swagger / OpenAPI (Swashbuckle)

### Frontend
- **Framework**: Angular 18 (Standalone Components)
- **Language**: TypeScript
- **Forms**: Angular Reactive Forms (`FormBuilder`, `FormGroup`, `Validators`)
- **HTTP Client**: `HttpClient` with RxJS `Observables` & error handling
- **UI Styling**: Bootstrap 5

---

## ✨ Features

- **Books List Page**: View inventory table displaying Title, Author, ISBN, Category, and Available Copies.
- **Add / Edit Book Page**: Reactive Form for adding or editing book details.
- **Client & Server Validation**: Real-time feedback for required fields and non-negative stock.
- **Unique ISBN Enforcement**: Enforced by backend logic (`409 Conflict`) and SQL Server database unique index (`HasIndex().IsUnique()`).
- **RESTful API**: Clean HTTP endpoints returning standard status codes (`200`, `201`, `204`, `400`, `404`, `409`).
- **CORS Configured**: Pre-configured policy allowing Angular (`http://localhost:4200`) to communicate with the Web API.

---

## 📁 Project Structure

```text
Task/
├── BookstoreApi/                  # ASP.NET Core 8 Web API
│   ├── Controllers/
│   │   └── BooksController.cs     # RESTful API Endpoints (CRUD)
│   ├── Data/
│   │   └── BookstoreDbContext.cs  # EF Core DbContext & Unique ISBN Constraint
│   ├── DTOs/
│   │   ├── BookDto.cs             # Response DTO
│   │   ├── CreateBookDto.cs       # Request DTO for creating a book
│   │   └── UpdateBookDto.cs       # Request DTO for updating a book
│   ├── Migrations/
│   │   └── InitialCreate.cs       # EF Core Database Migration
│   ├── Models/
│   │   └── Book.cs                # Database Entity Model
│   ├── Program.cs                 # Services, CORS, DbContext & Middleware pipeline
│   ├── appsettings.json           # SQL Server Connection Strings
│   └── BookstoreApi.csproj        # .NET 8 Project file
│
└── bookstore-ui/                  # Angular 18 Application
    ├── src/
    │   ├── app/
    │   │   ├── components/
    │   │   │   ├── book-list/     # Books Table & Delete Action
    │   │   │   └── book-form/     # Add/Edit Reactive Form
    │   │   ├── models/
    │   │   │   └── book.model.ts  # TypeScript Book Interface
    │   │   ├── services/
    │   │   │   └── book.service.ts# HttpClient API Communication & Error Handler
    │   │   ├── app.component.ts   # Root component with Bootstrap Navbar
    │   │   ├── app.config.ts      # Angular Providers (Router, HttpClient)
    │   │   └── app.routes.ts      # Routing Configuration
    │   ├── index.html             # Entry HTML with Bootstrap 5 CDN
    │   └── styles.css             # Global CSS styles
    └── package.json
```

---

## ⚡ Prerequisites & Requirements

1. **.NET 8.0 SDK** or higher installed.
2. **Node.js (v18+)** and **npm** installed.
3. **SQL Server** or **SQL Server LocalDB** instance available locally.

---

## 🚀 Setup & Execution Guide

### 1. Database Setup & EF Core Migrations (Backend)

1. Open a terminal in `BookstoreApi/`:
   ```powershell
   cd BookstoreApi
   ```

2. Configure your SQL Server connection string in `appsettings.json` if needed:
   ```json
   "ConnectionStrings": {
     "DefaultConnection": "Server=(localdb)\\mssqllocaldb;Database=BookstoreDb;Trusted_Connection=True;MultipleActiveResultSets=true;TrustServerCertificate=True"
   }
   ```
   *(For full SQL Server Express or Developer Edition, update `Server=localhost` or `Server=.\\SQLEXPRESS`).*

3. Apply EF Core Migrations to create the `BookstoreDb` database and `Books` table:
   ```powershell
   dotnet ef database update
   ```

4. Run the ASP.NET Core API server:
   ```powershell
   dotnet run
   ```
   - Swagger UI available at: `https://localhost:7000/swagger` or `http://localhost:5000/swagger`
   - API endpoints base URL: `https://localhost:7000/api/books`

---

### 2. Frontend Setup (Angular)

1. Open a new terminal in `bookstore-ui/`:
   ```powershell
   cd bookstore-ui
   ```

2. Install dependencies (if not already installed):
   ```powershell
   npm install
   ```

3. Start the Angular development server:
   ```powershell
   npm start
   ```

4. Open your browser and navigate to:
   `http://localhost:4200`

---

## 🌐 REST API Endpoints Table

| Method | Endpoint | Description | Expected Status Codes |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/books` | Retrieve all books | `200 OK` |
| `GET` | `/api/books/{id}` | Retrieve single book by ID | `200 OK`, `404 Not Found` |
| `POST` | `/api/books` | Add new book | `201 Created`, `400 Bad Request`, `409 Conflict` |
| `PUT` | `/api/books/{id}` | Update existing book details | `204 No Content`, `400 Bad Request`, `404 Not Found`, `409 Conflict` |
| `DELETE` | `/api/books/{id}` | Delete a book by ID | `204 No Content`, `404 Not Found` |

---

## 🔍 Validation Rules

- **Title**: Required (`[Required]`, `Validators.required`).
- **ISBN**: Required (`[Required]`, `Validators.required`). Must be unique across all books.
- **Available Copies**: Must be zero or a positive integer (`[Range(0, int.MaxValue)]`, `Validators.min(0)`). Negative values are rejected by client & server validation.
