# Student Management System — Next.js + PostgreSQL

Full-stack Student Management System using **Next.js 15**, **PostgreSQL**, **Prisma**, and **TypeScript** — built for portfolio showcase (Sushil Kumar).

## Stack

| Layer    | Technology |
|----------|------------|
| Framework | Next.js 15 (App Router) |
| Database  | PostgreSQL |
| ORM       | Prisma |
| Auth      | JWT + bcrypt |
| Language  | TypeScript |

## Features

- JWT authentication (admin / teacher roles)
- Dashboard with stats and department chart
- Student CRUD with search, filters, pagination
- REST API via Next.js Route Handlers
- PostgreSQL with Prisma migrations

## Prerequisites

- Node.js 18+
- PostgreSQL 14+ (local or cloud — e.g. Supabase, Neon, Railway)

## Quick Start

### 1. Install dependencies

```powershell
cd "D:\Projects\Student-Management-System-Next"
npm install
```

### 2. Configure PostgreSQL

Create a database:

```sql
CREATE DATABASE student_management;
```

Copy `.env.example` to `.env` and set your connection string:

```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/student_management?schema=public"
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d
```

### 3. Push schema & seed

```powershell
npm run db:push
npm run db:seed
```

### 4. Run development server

```powershell
npm run dev
```

Open **http://localhost:3000**

### Demo logins

| Role    | Email              | Password    |
|---------|--------------------|-------------|
| Admin   | admin@sms.com      | admin123    |
| Teacher | teacher@sms.com    | teacher123  |

## API Routes

| Method | Route                    | Description     |
|--------|--------------------------|-----------------|
| POST   | `/api/auth/login`        | Login           |
| POST   | `/api/auth/register`     | Register        |
| GET    | `/api/auth/me`           | Current user    |
| GET    | `/api/students/stats`    | Dashboard stats |
| GET    | `/api/students`          | List students   |
| POST   | `/api/students`          | Create student  |
| GET    | `/api/students/[id]`     | Get student     |
| PUT    | `/api/students/[id]`     | Update student  |
| DELETE | `/api/students/[id]`     | Delete student  |

## Scripts

| Command           | Description              |
|-------------------|--------------------------|
| `npm run dev`     | Start dev server         |
| `npm run build`   | Production build         |
| `npm run db:push` | Sync Prisma schema to DB |
| `npm run db:seed` | Seed demo data           |
| `npm run db:studio` | Open Prisma Studio     |

## Project Structure

```
Student-Management-System-Next/
├── prisma/
│   ├── schema.prisma    # PostgreSQL models
│   └── seed.ts
├── src/
│   ├── app/
│   │   ├── api/         # Route handlers
│   │   ├── (dashboard)/ # Protected pages
│   │   └── login/
│   ├── components/
│   ├── context/
│   └── lib/
└── README.md
```

## Related Project

The original **MERN** version (MongoDB) lives at:

`D:\Projects\Student Management System\`

## License

MIT
