# ShopMini Server

Express REST API for Lab 5. Product data is held in memory and resets when the server restarts; the MySQL schema and sample data are prepared for the next lab.

## Run

Requires Node.js with support for `--env-file` (Node 20.6 or newer).

```sh
npm install
npm run dev
```

The server listens on `http://localhost:4000` by default. Change `PORT` in `.env` to use another port.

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
- `GET /api/categories`

Example requests are in `requests.http`.
