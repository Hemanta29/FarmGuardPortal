# Overview

FarmGuard AMU Portal is a Digital Farm Management System focused on monitoring Antimicrobial Usage (AMU) and Maximum Residue Limits (MRL) compliance for livestock farms. The application provides comprehensive farm management capabilities including animal tracking, treatment management, compliance monitoring, and analytics dashboards. It's designed as a single-page application (SPA) with role-based access for farmers, veterinarians, and regulators.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **React 18 SPA**: Built with TypeScript using modern React patterns including hooks and functional components
- **Component Library**: Extensive use of shadcn/ui components built on Radix UI primitives for consistent design
- **Routing**: Client-side routing with Wouter for lightweight navigation
- **State Management**: TanStack React Query for server state with local storage for offline functionality
- **Styling**: Tailwind CSS with custom CSS variables for theming, farm-themed green color scheme

## Development Environment
- **Build System**: Vite for fast development and optimized production builds
- **TypeScript Configuration**: Strict mode enabled with path aliases for clean imports
- **Code Organization**: Modular structure with separation of concerns (pages, components, hooks, lib)

## Data Management
- **Database Schema**: Drizzle ORM with PostgreSQL backend configured for production
- **Local Storage**: Comprehensive offline functionality with LocalStorageManager for caching
- **Mock Data System**: Extensive mock data generators for development and testing

## Authentication & Authorization
- **Role-Based Access**: Support for Farmer, Veterinarian, and Regulator roles
- **Session Management**: Express session handling with PostgreSQL session store

## Key Features Architecture
- **QR Code System**: Animal identification and quick access to records
- **Voice Assistant**: Web Speech API integration for hands-free operation
- **Charts & Analytics**: Chart.js integration for data visualization
- **Responsive Design**: Mobile-first approach with adaptive layouts
- **Progressive Web App**: Service worker ready with offline capabilities

## Development Patterns
- **Component Composition**: Reusable UI components with consistent props interfaces
- **Custom Hooks**: Separation of business logic into reusable hooks
- **Type Safety**: Comprehensive TypeScript types for data models and API responses
- **Loading States**: Consistent loading skeleton patterns across components

# External Dependencies

## Core Frontend Stack
- React 18 with TypeScript for the main application framework
- Vite as the build tool and development server
- Tailwind CSS for styling and responsive design
- Wouter for client-side routing

## UI Component Library
- shadcn/ui components built on Radix UI primitives
- Lucide React for consistent iconography
- Class Variance Authority for component variant management

## Data & State Management
- TanStack React Query for server state and caching
- Drizzle ORM for database schema and queries
- Zod for runtime type validation and schema creation

## Database & Storage
- PostgreSQL as the primary database (via @neondatabase/serverless)
- connect-pg-simple for session storage
- Local storage for offline data persistence

## Development & Build Tools
- ESBuild for production server bundling
- PostCSS with Autoprefixer for CSS processing
- TypeScript for type checking and compilation

## Web APIs & Integrations
- Web Speech API for voice recognition features
- Camera API for QR code scanning functionality  
- Chart.js for data visualization and analytics
- Date-fns for date manipulation and formatting

## Server Infrastructure
- Express.js server with TypeScript support
- Replit deployment platform integration
- Environment-based configuration for development and production