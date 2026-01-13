# replit.md

## Overview

This is an **Attendance Tracker** application - a client-side web app for students to track their class attendance across multiple subjects. The app calculates attendance percentages, provides visual feedback on attendance status, and stores all data locally in the browser using localStorage. The application is built with React frontend and an Express backend that primarily serves static files.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for async state, React hooks for local state
- **Styling**: Tailwind CSS with custom design system using CSS variables for theming
- **UI Components**: shadcn/ui component library (Radix UI primitives with custom styling)
- **Animations**: Framer Motion for smooth UI animations
- **Build Tool**: Vite with React plugin

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Purpose**: Primarily serves static files in production, development uses Vite dev server
- **HTTP Server**: Node.js native http module wrapping Express
- **Build**: esbuild for production server bundling

### Data Storage
- **Client-side only**: All attendance data stored in browser localStorage
- **Key**: `attendance_tracker_data_v1`
- **Schema**: Zod schemas defined in `shared/schema.ts` for type validation
- **Database Config**: Drizzle ORM configured for PostgreSQL (prepared for future use, not currently active)

### Project Structure
```
├── client/           # React frontend application
│   ├── src/
│   │   ├── components/   # React components including shadcn/ui
│   │   ├── hooks/        # Custom React hooks (useAttendance, useTheme)
│   │   ├── lib/          # Utility functions
│   │   └── pages/        # Page components
├── server/           # Express backend
├── shared/           # Shared types and schemas
└── script/           # Build scripts
```

### Key Design Patterns
- **Client-first storage**: No server-side data persistence, all data in localStorage
- **Theme system**: Light/dark mode with system preference detection
- **Component composition**: shadcn/ui pattern with Radix primitives
- **Path aliases**: `@/` for client source, `@shared/` for shared code

## External Dependencies

### UI Framework
- **Radix UI**: Headless UI primitives (dialog, dropdown, toast, etc.)
- **Tailwind CSS**: Utility-first CSS framework
- **class-variance-authority**: Component variant management
- **Framer Motion**: Animation library
- **Lucide React**: Icon library

### Data & Validation
- **Zod**: Runtime type validation and schema definition
- **Drizzle ORM/Zod**: Database schema integration (configured for PostgreSQL)
- **TanStack React Query**: Server state management

### Build & Development
- **Vite**: Frontend build tool with HMR
- **esbuild**: Production server bundling
- **TypeScript**: Type checking across frontend and backend

### Database (Prepared)
- **PostgreSQL**: Configured via `DATABASE_URL` environment variable
- **Drizzle Kit**: Database migrations and schema management
- **connect-pg-simple**: Session storage (available but not currently used)

### Fonts
- **Google Fonts**: Inter (sans-serif) and Outfit (display font)