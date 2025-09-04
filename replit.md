# Overview

A luxury leather care service website built with React and Express.js. The application provides a professional online presence for "鞋博士" (Shoe Doctor), a premium leather care service specializing in cleaning, restoration, and color repair for luxury shoes, bags, and accessories. The website features service pricing, a contact form with inquiry management, and integrates with LINE for customer communication.

# User Preferences

Preferred communication style: Simple, everyday language.
Programming background: Visual Studio, HTML, and C# development experience.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Library**: Shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom luxury-themed design system
- **State Management**: TanStack Query for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **API Design**: RESTful API with JSON responses
- **Data Storage**: In-memory storage implementation with interface for future database integration
- **Validation**: Zod schemas shared between client and server
- **Development**: Hot reload with Vite integration in development mode

## Data Storage Solutions
- **Current**: In-memory storage using Map data structures for users and inquiries
- **Database Ready**: Drizzle ORM configured for PostgreSQL with schema definitions
- **Schema**: Separate shared schema module with type-safe database models

## Authentication and Authorization
- **Current**: Basic user schema defined but not implemented in routes
- **Session Management**: Connect-pg-simple configured for PostgreSQL session storage
- **Future Ready**: Authentication infrastructure prepared but not actively used

## Design System
- **Typography**: Custom font stack with Playfair Display, Inter, and Geist Mono
- **Color Palette**: Luxury-themed with primary dark blues and gold accents
- **Components**: Comprehensive UI component library with consistent styling
- **Responsive**: Mobile-first design with Tailwind breakpoints
- **Animations**: Hover effects and smooth transitions throughout

## Development Workflow
- **Build Process**: Separate client and server builds with esbuild for production
- **Development**: Integrated Vite dev server with Express backend
- **Type Safety**: Shared TypeScript types between client and server
- **Code Quality**: TypeScript strict mode with comprehensive type checking

# External Dependencies

## Database
- **Neon Database**: Serverless PostgreSQL configured via DATABASE_URL
- **ORM**: Drizzle ORM with PostgreSQL dialect for type-safe database operations
- **Migrations**: Drizzle Kit for database schema management

## UI Components
- **Radix UI**: Comprehensive set of accessible, unstyled components
- **Lucide React**: Icon library for consistent iconography
- **Embla Carousel**: Carousel component for image galleries

## Development Tools
- **Replit Integration**: Custom Vite plugins for Replit development environment
- **Runtime Error Handling**: Replit error overlay for development debugging

## Communication Services
- **LINE Integration**: Placeholder implementation for LINE official account integration
- **Contact Forms**: Form submissions stored locally with plan for LINE forwarding

## Styling and Design
- **Google Fonts**: Custom font loading for typography hierarchy
- **Tailwind CSS**: Utility-first CSS framework with custom configuration
- **CSS Variables**: Dynamic theming support with CSS custom properties

## State Management
- **TanStack Query**: Server state synchronization and caching
- **React Hook Form**: Form state management with validation
- **Zod**: Runtime type validation for forms and API endpoints