# Hariom Rajwadi Tea Stall Website

## Overview

A simple, clean, and responsive informational website for a local tea shop named "Hariom Rajwadi Tea Stall". This is not an e-commerce site - it serves as a digital presence for the business with sections for home, about, menu display, and contact information. The website features smooth scroll animations, floating social media buttons (WhatsApp and Instagram), and a contact form that stores inquiries in a database.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript
- **Routing**: Wouter (lightweight client-side routing)
- **Styling**: Tailwind CSS with shadcn/ui component library
- **Animations**: Framer Motion for smooth scroll animations and page transitions
- **Smooth Scrolling**: react-scroll for section navigation
- **State Management**: TanStack React Query for server state
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript (ESM modules)
- **API Pattern**: RESTful endpoints defined in shared routes
- **Build System**: Vite for frontend, esbuild for server bundling

### Data Storage
- **Database**: PostgreSQL with Drizzle ORM
- **Schema Location**: `shared/schema.ts` - defines inquiry table for contact form submissions
- **Migrations**: Drizzle Kit for database schema management

### Project Structure
```
client/           # Frontend React application
  src/
    components/   # UI components including shadcn/ui
    pages/        # Page components (Home, NotFound)
    hooks/        # Custom React hooks
    lib/          # Utilities and query client
server/           # Backend Express application
  index.ts        # Server entry point
  routes.ts       # API route handlers
  storage.ts      # Database operations
  db.ts           # Database connection
shared/           # Shared code between client/server
  schema.ts       # Drizzle database schema
  routes.ts       # API route definitions with Zod validation
```

### Key Design Patterns
- **Shared Types**: Schema and route definitions shared between frontend and backend via `@shared/*` path alias
- **Type-safe API**: Zod schemas validate both client requests and server inputs
- **Component Library**: shadcn/ui provides accessible, customizable UI components
- **Path Aliases**: `@/*` for client code, `@shared/*` for shared code, `@assets/*` for attached assets

## External Dependencies

### Database
- **PostgreSQL**: Primary database (requires DATABASE_URL environment variable)
- **Drizzle ORM**: Type-safe database queries and schema management
- **connect-pg-simple**: PostgreSQL session storage (available if needed)

### Third-Party Services
- **WhatsApp Integration**: Direct link to WhatsApp chat (phone: 919601625187)
- **Instagram Integration**: Placeholder link for shop's Instagram profile

### Key NPM Packages
- **UI**: @radix-ui/* primitives, class-variance-authority, tailwind-merge
- **Forms**: react-hook-form, @hookform/resolvers, zod
- **Animations**: framer-motion, react-scroll
- **Data Fetching**: @tanstack/react-query