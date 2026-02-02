# Inventory Management System

A RESTful API backend for managing warehouse inventory built with TypeScript, Express, and MongoDB using Object-Oriented Programming principles.

## Implemented Features

- Full CRUD Operations
- Search & Filter
- Pagination & Sorting
- Validation
- Error Handling
- JWT Authentication
- OOP Architecture

## Tech Stack

- TypeScript
- Express
- MongoDB
- Mongoose
- JWT

## Auth Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login user |
| GET | /api/auth/profile | Get current user (auth required) |

## Items Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/items | Get all items (with filters) |
| GET | /api/items/:id | Get item by ID |
| GET | /api/items/low-stock | Get low stock items |
| POST | /api/items | Create new item (auth required) |
| PUT | /api/items/:id | Update item (auth required) |
| DELETE | /api/items/:id | Delete item (auth required) |

## Query Parameters

`GET /api/items` supports:

- `search` - Search by name, description, or category
- `category` - Filter by category
- `minPrice` / `maxPrice` - Filter by price range
- `minQuantity` / `maxQuantity` - Filter by quantity range
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)
- `sortBy` - Sort field (default: createdAt)
- `sortOrder` - Sort order: asc/desc (default: desc)

## Request Examples

### Register a user

```
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

### Login

```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Create an item

```
POST /api/items
Content-Type: application/json
Authorization: Bearer <token>

{
  "name": "Laptop",
  "description": "Gaming laptop 16GB RAM",
  "quantity": 50,
  "price": 999.99,
  "category": "Electronics"
}
```

### Get all items with filters

```
GET /api/items?category=Electronics&minPrice=100&page=1&limit=10&sortBy=price&sortOrder=asc
```

### Search items

```
GET /api/items?search=laptop
```

### Update an item

```
PUT /api/items/:id
Content-Type: application/json
Authorization: Bearer <token>

{
  "quantity": 45
}
```

### Delete an item

```
DELETE /api/items/:id
Authorization: Bearer <token>
```

## Response Format

### Success Response

```json
{
  "success": true,
  "data": [...],
  "pagination": {
    "currentPage": 1,
    "totalPages": 5,
    "totalItems": 50,
    "itemsPerPage": 10
  }
}
```

### Error Response

```json
{
  "success": false,
  "message": "Error description"
}
```

## Project Structure

```
src/
├── controllers/        # Request handlers
│   ├── auth.controller.ts
│   └── item.controller.ts
├── services/          # Business logic
│   ├── auth.service.ts
│   └── item.service.ts
├── models/            # Database schemas
│   ├── user.model.ts
│   └── item.model.ts
├── routes/            # API routes
│   ├── auth.routes.ts
│   └── item.routes.ts
├── middlewares/       # Custom middleware
│   ├── auth.middleware.ts
│   ├── validation.middleware.ts
│   └── error.middleware.ts
├── utils/             # Utilities
│   ├── interfaces.ts
│   └── errors.ts
├── app.ts            # Express app setup
└── server.ts         # Entry point
```

## Item Schema

```
{
  name: string          // Required
  description: string   // Required
  quantity: number      // Required, min: 0
  price: number         // Required, min: 0
  category: string      // Required
  createdAt: Date       // Auto-generated
  updatedAt: Date       // Auto-generated
}
```

## User Schema

```
{
  name: string          // Required
  email: string         // Required, unique
  password: string      // Required, min: 6 chars
  createdAt: Date       // Auto-generated
}
```
