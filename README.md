# AI Vendor Matching Engine

This is a production-ready monorepo for the AI Vendor Matching Engine.

## Tech Stack
- **Frontend**: React, TypeScript, Vite, TailwindCSS, React Router, TanStack Query, React Hook Form, Zod, Axios, Shadcn UI
- **Backend**: Fastify, TypeScript, Prisma ORM, MySQL, JWT, Redis, BullMQ, Zod, Swagger/OpenAPI
- **Monorepo**: npm workspaces
- **Tooling**: ESLint, Prettier

## Project Structure

The project is structured as a monorepo with `frontend` and `backend` workspaces.

### Root Directory
- `package.json`: Monorepo configuration setting up `npm workspaces`.
- `.eslintrc.json`: Root ESLint configuration.
- `.prettierrc`: Root Prettier configuration.

### Backend (`/backend`)
The backend is built with Fastify, TypeScript, and Prisma, structured using clean architecture principles.

- `src/controllers/`: Handles incoming HTTP requests, processes input, and returns HTTP responses. Keeps routing logic separate from business logic.
- `src/services/`: Contains the core business logic. Controllers call services to perform operations.
- `src/repositories/`: Data access layer. Encapsulates all interactions with the database (via Prisma), ensuring the business logic isn't tightly coupled to the DB.
- `src/routes/`: Defines the API endpoints and maps them to their respective controllers.
- `src/middlewares/`: Functions that run before the request hits the controller (e.g., authentication, logging, rate limiting).
- `src/plugins/`: Fastify plugins setup, including Swagger/OpenAPI, custom decorations, and database connections.
- `src/schemas/`: Database models and schemas.
- `src/validators/`: Zod validation schemas for request bodies, query parameters, and responses.
- `src/utils/`: Shared helper functions, constants, and utility classes.
- `src/jobs/`: Definitions for background jobs and tasks to be executed by the queue.
- `src/queues/`: BullMQ queue configurations, producers, and workers for asynchronous task processing using Redis.
- `src/types/`: TypeScript type definitions and interfaces used across the backend.
- `src/config/`: Environment variable validation and central configuration for the application (Redis, JWT, DB).
- `prisma/`: Prisma ORM configurations and database schemas.

### Frontend (`/frontend`)
The frontend is built with React, Vite, and Tailwind CSS.

- `src/components/`: Reusable, presentation-only UI components (e.g., buttons, inputs, Shadcn UI components).
- `src/pages/`: Top-level page components representing different views/routes in the application.
- `src/layouts/`: Structural layout components (e.g., DashboardLayout, AuthLayout) that wrap pages.
- `src/hooks/`: Custom React hooks, including TanStack Query hooks for data fetching and state management.
- `src/services/`: API client services (using Axios) to communicate with the backend.
- `src/routes/`: React Router configurations and route definitions.
- `src/store/`: Global state management configuration (if applicable, though TanStack Query handles server state).
- `src/types/`: TypeScript interfaces and types for frontend data models.
- `src/utils/`: Helper functions, formatting utilities, and shared constants.
- `tailwind.config.js`: TailwindCSS styling and Shadcn UI theme configuration.
- `components.json`: Configuration file for Shadcn UI CLI.
- `vite.config.ts`: Vite bundler configuration.

## Setup Instructions

1. Run `npm install` from the root directory to install dependencies for all workspaces.
2. Configure `.env` files in both frontend and backend based on your local environment.
3. For the backend, initialize the database using Prisma: `cd backend && npx prisma generate && npx prisma db push`.
4. Start the development server from the root using `npm run dev`.
