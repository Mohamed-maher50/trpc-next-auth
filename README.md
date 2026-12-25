
<div align="center">

# 📚 Book Management Platform

### Full-Stack Type-Safe Web Application

A book management application built with Next.js, tRPC,
Auth.js, and MongoDB, exploring end-to-end type safety,
authentication, server-state management, and reusable UI architecture.

![Next.js](https://img.shields.io/badge/Next.js-15-000000?style=for-the-badge&logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript)
![tRPC](https://img.shields.io/badge/tRPC-11-2596BE?style=for-the-badge&logo=trpc)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb)
![Prisma](https://img.shields.io/badge/Prisma-6-2D3748?style=for-the-badge&logo=prisma)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss)

</div>

---

## Overview

This project demonstrates how modern frontend and backend
technologies can work together to build a type-safe,
maintainable full-stack application.

The application provides a book management system while
exploring modern engineering patterns, including typed APIs,
authentication middleware, reusable forms, cursor-based
pagination, and server-state management.

## Key Features

- Book creation, retrieval, editing, and deletion.
- Case-insensitive book search.
- Cursor-based pagination.
- End-to-end API type inference with tRPC.
- Credentials-based authentication with Auth.js.
- JWT-based session management.
- Protected page routes and selected API procedures.
- Schema-based validation using Zod.
- Reusable create and edit forms.
- Server-state management with TanStack Query.
- Reusable UI components built with Radix UI and Tailwind CSS.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 — App Router |
| Frontend | React 19 |
| Language | TypeScript |
| API | tRPC v11 |
| Server State | TanStack Query v5 |
| Authentication | Auth.js / NextAuth v5 |
| Database | MongoDB |
| ORM | Prisma 6 |
| Validation | Zod 4 |
| Forms | React Hook Form |
| Styling | Tailwind CSS 4 |
| UI Components | Radix UI |
| Icons | Lucide React |
| Package Manager | pnpm |

## Application Architecture

```mermaid
flowchart TD
    A[Next.js Application] --> B[React Components]
    B --> C[React Hook Form]
    C --> D[Zod Validation]
    B --> E[TanStack Query]
    E --> F[tRPC Client]
    F --> G[tRPC Router]
    G --> H[Public Procedures]
    G --> I[Protected Procedures]
    I --> J[Auth.js Session]
    J --> K[Prisma ORM]
    H --> K
    K --> L[(MongoDB)]
```

## Engineering Highlights

### End-to-End Type Safety

tRPC enables the frontend to infer API input and output
types directly from the server router, reducing the need
for manually maintained API contracts.

### Server-State Management

TanStack Query provides the foundation for managing
asynchronous requests, caching, query state, and mutations.

### Reusable Form Architecture

The book form supports both creation and editing through
a TypeScript discriminated union.

React Hook Form and Zod provide structured form state
management and schema-based validation.

### Cursor-Based Pagination

The application uses database cursors instead of
traditional offset-based pagination.

The API retrieves an additional record to determine
whether another page is available and returns a next
cursor for subsequent requests.

### Authentication Architecture

Auth.js integrates with Prisma and MongoDB to demonstrate
credentials-based authentication and JWT sessions.

Authentication context is also integrated into tRPC,
allowing selected procedures to require a valid session.

## API Reference

| Procedure | Operation | Access |
|---|---|---|
| `books.get` | List and search books | Public |
| `books.byId` | Retrieve a book | Public |
| `books.create` | Create a book | Authenticated |
| `books.update` | Update a book | Public — pending protection |
| `books.delete` | Delete a book | Authenticated |

## Project Structure

```text
trpc-next-auth/
├── app/
│   ├── _lib/
│   │   └── auth.ts
│   ├── api/
│   │   ├── auth/
│   │   └── trpc/
│   │       ├── routers/
│   │       ├── client.tsx
│   │       ├── server.tsx
│   │       ├── init.ts
│   │       └── query-client.ts
│   ├── auth/
│   ├── books/
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ui/
│   ├── BookCard.tsx
│   ├── create-book-form.tsx
│   ├── login-form.tsx
│   └── search-bar.tsx
├── constants/
├── lib/
│   ├── schemas.ts
│   └── utils.ts
├── prisma/
│   └── schema.prisma
├── types/
├── middleware.ts
├── prisma.ts
└── package.json
```

## Getting Started

### Prerequisites

- Node.js
- pnpm
- MongoDB replica set or MongoDB Atlas

### 1. Clone the Repository

```bash
git clone https://github.com/Mohamed-maher50/trpc-next-auth.git
cd trpc-next-auth
```

### 2. Install Dependencies

```bash
pnpm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root:

```env
DATABASE_URL="your-mongodb-connection-string"
AUTH_SECRET="your-auth-secret"
```

Generate a secret using:

```bash
openssl rand -base64 32
```

### 4. Initialize Prisma

```bash
pnpm exec prisma generate
pnpm exec prisma db push
```

### 5. Start the Development Server

```bash
pnpm dev
```

Open http://localhost:3000 in your browser.

## Available Scripts

| Command | Description |
|---|---|
| `pnpm dev` | Start development server |
| `pnpm build` | Create production build |
| `pnpm start` | Start production server |
| `pnpm lint` | Run ESLint |

## Project Status & Roadmap

This repository is an engineering demonstration and is
not currently intended for production authentication.

- [x] Next.js App Router integration
- [x] Type-safe tRPC API
- [x] MongoDB and Prisma integration
- [x] Book CRUD operations
- [x] Cursor-based pagination
- [x] Schema-based form validation
- [x] JWT session integration
- [ ] Password hashing and verification
- [ ] Complete API authorization
- [ ] Unit and integration testing
- [ ] CI/CD pipeline
- [ ] Production deployment
- [ ] Complete sorting and pagination controls

## Author

**Mohamed Maher**

Frontend Software Engineer

[![GitHub](https://img.shields.io/badge/GitHub-Mohamed--maher50-181717?style=for-the-badge&logo=github)](https://github.com/Mohamed-maher50)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Mohamed_Maher-0077B5?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/mohamed-maher-2937a1204/)

---

<div align="center">

Built to explore modern, type-safe full-stack web development.

</div>
