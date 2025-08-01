# Dr. Tridib Chandra Chowdhury - Neurologist Website

## Overview

This is a professional medical website for Dr. Tridib Chandra Chowdhury, a neurologist with 22+ years of experience. The application is a full-stack web platform built with React (frontend) and Express.js (backend) that serves as a comprehensive digital presence for the doctor's practice. The site features appointment booking functionality, detailed service information, patient testimonials, and multiple practice locations across Kolkata.

The application is designed as a modern, responsive medical website that allows patients to learn about the doctor's expertise, view services offered, read testimonials, and book appointments online. It serves both as a marketing platform and a patient management tool.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing (lightweight alternative to React Router)
- **UI Components**: Shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom medical theme colors and responsive design
- **State Management**: TanStack Query (React Query) for server state management
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **Design System**: Custom medical theme with blue primary colors, consistent spacing, and accessibility features

### Backend Architecture
- **Framework**: Express.js with TypeScript running on Node.js
- **API Design**: RESTful API architecture with JSON responses
- **Database Integration**: Configured for PostgreSQL using Drizzle ORM
- **Storage Layer**: Abstracted storage interface with in-memory implementation for development
- **Error Handling**: Centralized error handling middleware with structured error responses
- **Development Server**: Vite integration for hot module replacement in development

### Data Storage Solutions
- **ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL (configured via Drizzle config)
- **Connection**: Neon Database serverless PostgreSQL adapter
- **Schema Management**: Shared schema definitions between frontend and backend using Drizzle and Zod
- **Migrations**: Database migrations managed through Drizzle Kit

### Authentication and Authorization
- **Current State**: No authentication system implemented
- **Session Management**: Express session configuration present (connect-pg-simple for PostgreSQL sessions)
- **Security**: Basic CORS and security headers (ready for future implementation)

### API Structure
- **Appointment Endpoints**:
  - `POST /api/appointments` - Create new appointment requests
  - `GET /api/appointments` - Retrieve appointments (admin functionality)
- **Data Validation**: Zod schemas for request/response validation
- **Error Responses**: Structured JSON error responses with appropriate HTTP status codes

## External Dependencies

### Core Framework Dependencies
- **@neondatabase/serverless** - Serverless PostgreSQL adapter for Neon Database
- **drizzle-orm** and **drizzle-zod** - Type-safe ORM and schema validation
- **@tanstack/react-query** - Server state management and caching
- **wouter** - Lightweight React routing library

### UI and Styling Dependencies
- **@radix-ui/* packages** - Headless UI components for accessibility and functionality
- **tailwindcss** - Utility-first CSS framework
- **class-variance-authority** and **clsx** - Conditional CSS class utilities
- **lucide-react** - Modern icon library

### Form and Validation Dependencies
- **react-hook-form** - Performant forms with minimal re-renders
- **@hookform/resolvers** - Integration with Zod validation
- **zod** - TypeScript-first schema validation

### Development Dependencies
- **vite** - Fast build tool and development server
- **typescript** - Type safety and enhanced developer experience
- **tsx** - TypeScript execution for Node.js server
- **esbuild** - Fast JavaScript bundler for production builds

### Third-party Service Integrations
- **Neon Database** - Serverless PostgreSQL hosting
- **Replit Integration** - Development environment integration with error modal and cartographer plugins
- **Google Fonts** - Inter font family for typography