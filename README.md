# ShopMini Server

Express REST API for ShopMini. Lab 6 connects products, categories, and orders to MySQL.

## Run

Requires Node.js with support for `--env-file` (Node 20.6 or newer).

```sh
npm install
npm run dev
```

The server listens on `http://localhost:4000` by default. Copy `.env.example` to `.env` and set the local MySQL credentials.

## MySQL database

Run `database/schema.sql` followed by `database/seed.sql` in MySQL Workbench or phpMyAdmin. The seed script creates four categories and twelve sample products.

## Endpoints

- `GET /api/health`
- `GET /api/products?keyword=...&category=...`
- `GET /api/products/:id`
- `POST /api/products`
- `PUT /api/products/:id`
- `PATCH /api/products/:id/stock`
- `DELETE /api/products/:id`
- `PATCH /api/products/:id/stock`
- `GET /api/categories`
- `POST /api/orders`
- `GET /api/orders`
- `GET /api/orders/:id`
- `PATCH /api/orders/:id/status`

Example requests are in `requests.http`.
