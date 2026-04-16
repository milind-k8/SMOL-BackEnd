# SMOL APIs - Dynamic SQLite Explorer 🚀

A lightweight, zero-config, and self-documenting backend built with **Bun** and **ElysiaJS**. Designed specifically for modern apps that need instant, dynamic storage without the overhead of manually defining database schemas.

---

## 🤖 AI Integration Guide (System Prompt)
*Copy and paste this into your AI coding assistant to let it manage your backend:*

> "You are building a client app connected to a SMOL API backend.
> - **Base URL**: http://localhost:8808
> - **Storage Model**: Data is hierarchical: `/:appName/:tableName`.
> - **Schema-less**: Simply `POST` a JSON object to a table; it will be created automatically if it doesn't exist.
> - **Universal ID**: Every table has an `id` primary key. Use this for `PUT` and `DELETE`.
> - **Lowercase Enforcement**: All string data is stored in lowercase for reliable filtering.
> - **Operations**:
>   - `POST /:app/:table?pk=key`: Create/Insert data. Use `pk` for unique constraints.
>   - `GET /:app/:table`: Fetch records. Supports `?search=xx` (global), `?filter=col:val` (exact), `?limit=10` (default), and `?offset=0` (default).
>   - `PUT /:app/:table/:id`: Update by numeric ID.
>   - `DELETE /:app/:table/:id`: Delete by numeric ID.
>   - `GET /:app`: Inspect all tables in your app."

---

## ✨ Features

- **🚀 Dynamic Schema**: No migrations. The database adapts to your JSON structure in real-time.
- **🆔 Universal IDs**: Every record gets a stable, auto-incrementing `id` for management.
- **🔍 Advanced Querying**: Built-in support for global `search`, column-based `filter`, and `limit/offset` pagination.
- **⚠️ Unique Constraints**: Support for custom primary/unique keys via the `?pk=` parameter.
- **🧼 Sanitized Storage**: Enforces lowercase string storage to prevent case-sensitive search bugs.
- **⚡️ Interactive Docs**: Premium API Explorer available at `/docs` with live `curl` and `fetch` generation.

---

## 🛠 Setup & Running

### Option 1: Using Docker (Recommended)
```bash
docker-compose up --build -d
```
*The server will run on port **8808**.*

### Option 2: Using Bun (Local)
```bash
bun install
bun run start
```
*For development with auto-reload: `bun run dev`.*

---

## 📖 API Documentation

### 1. Create or Add Data
- **Path**: `POST /:appName/:tableName`
- **Optional**: `?pk=fieldName` (Ensures the specified field is UNIQUE in the table).
- **Behavior**: If the table does not exist, it is created based on the keys in your JSON. An `id` column is always added.

### 2. Fetch Data
- **Path**: `GET /:appName/:tableName`
- **Query Params**:
  - `search=term`: Case-insensitive search across all text columns.
  - `filter=col:val`: Exact match filter for a specific column.
  - `limit=N`: Maximum number of records to return (Default: **10**).
  - `offset=N`: Number of records to skip for pagination (Default: **0**).

### 3. Update Record
- **Path**: `PUT /:appName/:tableName/:id`
- **Body**: JSON object with fields to update.

### 4. Delete Operations
- **Single Record**: `DELETE /:appName/:tableName/:id`
- **Clear All Data**: `DELETE /:appName/:tableName` (Keeps table structure).
- **Drop Table**: `DELETE /:appName/:tableName?drop=true` (Removes table entirely).

### 5. Inspect App Schema
- **Path**: `GET /:appName`
- **Returns**: A list of all tables and their column definitions.

---

## 🏗 Built With
- [Bun](https://bun.sh/) - Fast JS runtime.
- [ElysiaJS](https://elysiajs.com/) - High-performance web framework.
- [SQLite](https://sqlite.org/) - Zero-config embedded database.
