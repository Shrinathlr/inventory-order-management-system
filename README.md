# Inventory & Order Management System

Full-stack inventory and order management app with FastAPI, React, PostgreSQL, and Docker.

## Prerequisites

- Docker Desktop
- Node.js 20+ (optional, for local frontend dev)
- Python 3.11+ (optional, for local backend dev)

## Quick Start (Docker)

1. Copy environment files:

```bash
cp .env.example .env
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

2. Align `backend/.env` credentials with root `.env` (`POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB`).

3. Start the stack:

```bash
docker compose up --build
```

4. Open:

- Frontend: http://localhost:5173
- API docs: http://localhost:8000/docs
- Health: http://localhost:8000/health

## API Overview

| Resource   | Endpoints |
|-----------|-----------|
| Products  | `GET/POST /api/products/`, `GET/PUT/DELETE /api/products/{id}` |
| Customers | `GET/POST /api/customers/`, `GET/PUT/DELETE /api/customers/{id}` |
| Orders    | `GET/POST /api/orders/`, `GET /api/orders/{id}`, `PUT /api/orders/{id}/cancel` |

## Business Rules

- Product SKU must be unique.
- Customer email must be unique.
- Orders reject insufficient stock and deduct inventory on success.
- Cancelling an order restores stock.

## Production Notes

- Replace default passwords before public deployment.
- Use managed PostgreSQL and HTTPS reverse proxy.
- Build frontend with `npm run build` and serve static assets via nginx for production.
