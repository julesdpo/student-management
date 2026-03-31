# Student Management — Backend (Node.js)

Express 4 REST API backed by Prisma ORM and MySQL 8.

## Stack

| Layer      | Technology                                |
|------------|-------------------------------------------|
| Runtime    | Node.js 18+                               |
| Framework  | Express 4                                 |
| ORM        | Prisma 5                                  |
| Database   | MySQL 8                                   |
| Validation | express-validator 7                       |
| Docs       | swagger-jsdoc + swagger-ui-express        |
| Logging    | Winston 3                                 |

## Quick start

```bash
# 1. Install dependencies
npm install

# 2. Copy env template and fill in your values
cp .env.example .env

# 3. Generate Prisma client
npm run db:generate

# 4. Run migrations (or use database/init.sql manually)
npm run db:migrate

# 5. Start dev server with hot-reload
npm run dev
```

## Environment variables

| Variable       | Description                                  | Default                                            |
|----------------|----------------------------------------------|----------------------------------------------------|
| `PORT`         | HTTP port                                    | `4000`                                             |
| `DATABASE_URL` | Prisma connection string                     | `mysql://root:password@localhost:3306/StudentManagement_Dev` |
| `NODE_ENV`     | `development` or `production`                | `development`                                      |
| `FRONTEND_URL` | Allowed CORS origin                          | `http://localhost:3000`                            |

## API endpoints

| Method | Path                | Description          |
|--------|---------------------|----------------------|
| GET    | `/api/students`     | List all students    |
| GET    | `/api/students/:id` | Get one student      |
| POST   | `/api/students`     | Create a student     |
| PUT    | `/api/students/:id` | Update a student     |
| DELETE | `/api/students/:id` | Delete a student     |
| GET    | `/api-docs`         | Swagger UI           |
| GET    | `/health`           | Health check         |

## Scripts

```bash
npm run dev          # Start with nodemon
npm start            # Start without nodemon
npm run db:generate  # Re-generate Prisma client after schema changes
npm run db:migrate   # Apply migrations
npm run db:studio    # Open Prisma Studio GUI
```
