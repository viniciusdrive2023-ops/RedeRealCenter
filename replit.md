# Overview

This is a React-based landing page application for Rede Real Center (a Brazilian gas station network) designed to promote their mobile app. The project uses a modern full-stack architecture with React frontend, Express.js backend, and PostgreSQL database integration. The landing page includes sections for hero content, app benefits, how-it-works steps, customer testimonials, and download calls-to-action for both iOS and Android platforms.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **React with TypeScript**: Modern component-based architecture using functional components and hooks
- **UI Framework**: Shadcn/ui components built on Radix UI primitives for accessibility and consistency
- **Styling**: Tailwind CSS with custom CSS variables for theming, including brand-specific colors for Rede Real Center
- **State Management**: TanStack React Query for server state management and data fetching
- **Routing**: Wouter for lightweight client-side routing
- **Build Tool**: Vite for fast development and optimized production builds

## Backend Architecture
- **Express.js**: RESTful API server with middleware for JSON parsing, CORS, and request logging
- **TypeScript**: Full type safety across the backend codebase
- **Storage Interface**: Abstracted storage layer with in-memory implementation for development and extensibility for database integration
- **Session Management**: Express sessions with PostgreSQL store support via connect-pg-simple

## Data Layer
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Schema Management**: Centralized schema definitions in shared directory with Zod validation
- **Migrations**: Drizzle Kit for database schema migrations and management
- **Connection**: Neon Database serverless PostgreSQL for cloud deployment

## Development Workflow
- **Monorepo Structure**: Shared types and schemas between frontend and backend
- **Hot Reload**: Vite development server with HMR for frontend, tsx for backend development
- **Type Safety**: Strict TypeScript configuration across all packages
- **Build Process**: Separate builds for client (Vite) and server (esbuild) with production optimizations

## UI/UX Design System
- **Component Library**: Comprehensive set of reusable UI components (buttons, cards, forms, etc.)
- **Theme System**: CSS custom properties for consistent theming and dark mode support
- **Responsive Design**: Mobile-first approach with Tailwind's responsive utilities
- **Accessibility**: Radix UI primitives ensure WCAG compliance and keyboard navigation

# External Dependencies

## Core Framework Dependencies
- **@tanstack/react-query**: Server state management and caching
- **express**: Node.js web application framework
- **react**: UI library for building user interfaces
- **wouter**: Lightweight router for React applications

## Database and ORM
- **@neondatabase/serverless**: Serverless PostgreSQL client for Neon Database
- **drizzle-orm**: Type-safe ORM with excellent TypeScript integration
- **drizzle-kit**: CLI tool for database migrations and schema management
- **connect-pg-simple**: PostgreSQL session store for Express sessions

## UI and Styling
- **@radix-ui/react-***: Comprehensive set of accessible UI primitives
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Utility for managing component variants
- **clsx**: Utility for constructing className strings conditionally

## Development Tools
- **vite**: Fast build tool and development server
- **typescript**: Static type checking
- **esbuild**: Fast JavaScript bundler for production builds
- **tsx**: TypeScript execution engine for development

## Form and Validation
- **react-hook-form**: Performant forms with easy validation
- **@hookform/resolvers**: Validation resolvers for react-hook-form
- **zod**: TypeScript-first schema validation library
- **drizzle-zod**: Integration between Drizzle ORM and Zod schemas

## Utility Libraries
- **date-fns**: Modern JavaScript date utility library
- **nanoid**: Tiny, secure, URL-friendly unique string ID generator
- **lucide-react**: Beautiful and consistent icon library
- **react-icons**: Popular icon library with Font Awesome, Material Design icons