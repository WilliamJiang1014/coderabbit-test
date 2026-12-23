# User Management API

A simple REST API for user management. Built with Express.js and TypeScript.

## Endpoints

- `GET /users` - List all users
- `GET /users/:id` - Get user by ID
- `POST /users` - Create a new user
- `PUT /users/:id` - Update user
- `DELETE /users/:id` - Delete user
- `POST /auth/login` - User login

## Getting Started

```bash
npm install
npm run build
npm start
```

## Paginated user directory

`GET /users/pages?page=1&pageSize=20` lists users by ascending ID. Pages
start at 1. The defaults are page 1 and 20 items. Invalid page numbers
or page sizes outside 1–100 return HTTP 400.

Every successful response includes an items array and pagination metadata.
A partial final page counts as a page. A page beyond the end returns
the same object with an empty items array and hasNext set to false.

For 21 users with IDs 1 through 21, page 2 at size 20 returns:

```json
{"items":[{"id":21,"username":"sample"}],"pagination":{"page":2,"pageSize":20,"total":21,"totalPages":2,"hasNext":false}}
```
