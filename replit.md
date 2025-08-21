# MRDC Infrastructure Management System

## Overview

This is a full-stack spatial infrastructure management system built for the Mutare Rural District Council. The application provides an interactive web-based GIS interface for managing, visualizing, and analyzing infrastructure data across different wards. It features a responsive, mobile-first design with shapefile import capabilities for complete geometric data including roads, buildings, and other infrastructure assets. The system supports both individual point-based infrastructure entry and bulk import from shapefiles with full geometry preservation.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **UI Library**: Shadcn/ui components with Radix UI primitives
- **Styling**: Tailwind CSS with custom design system
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **Build Tool**: Vite with custom configuration

### Backend Architecture
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js for REST API
- **Database**: PostgreSQL with full spatial data support
- **ORM**: Drizzle ORM with PostgreSQL adapter
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **Storage**: Database-backed with automatic seeding and migrations

### Design System
- **Component Library**: Custom implementation using Radix UI primitives
- **Theme**: "New York" style with neutral base colors
- **CSS Variables**: Extensive use for theming and dark mode support
- **Mobile-first**: Responsive design with mobile breakpoints

## Key Components

### 1. Database Schema
- **Users**: Role-based authentication (administrator, planning_officer, field_officer, public)
- **Wards**: Administrative divisions with codes, descriptions, and optional boundary geometry
- **Infrastructure**: Spatial entities with full GeoJSON geometry (Point, LineString, Polygon), types, status, properties, and metadata
- **Shapefile Import**: Complete geometry preservation with attribute mapping
- **Audit Trail**: Created/updated timestamps and approval workflow

### 2. Infrastructure Types
- Roads
- Schools
- Clinics
- Water facilities
- Buildings
- Households

### 3. Interactive Map Interface
- **Map Engine**: Leaflet integration with OpenStreetMap tiles
- **Spatial Features**: Full geometry support including points, lines, and polygons with custom styling
- **Interactive Elements**: Clickable features with popup information showing geometry type and properties
- **Geometry Rendering**: Roads as polylines, buildings as polygons, facilities as styled points
- **Responsive Layout**: Sidebar control panel (30% width) and map display (70% width)

### 4. Control Panel Features
- Infrastructure type filters with master toggle
- Ward selector with search capabilities
- Quick filter buttons for critical infrastructure
- Layer controls with opacity sliders
- Export functionality (CSV, GeoJSON)
- **Shapefile Import**: Upload .shp or .zip files with automatic feature extraction
- **Bulk Operations**: Import entire road networks, building datasets, or infrastructure collections
- Individual infrastructure creation with point geometry
- Theme toggle and sync/offline mode

### 5. Role-Based Permissions
- **Administrator**: Full CRUD access and schema modification
- **Planning Officers**: Add/edit with versioning and change logs
- **Field Officers**: Mobile access with offline edits pending approval
- **Public**: View-only access to approved infrastructure

## Data Flow

### API Endpoints
- `GET /api/wards` - Retrieve all wards
- `POST /api/wards` - Create new ward
- `GET /api/infrastructure` - Retrieve infrastructure with optional filters
- `POST /api/infrastructure` - Create new infrastructure
- `PUT /api/infrastructure/:id` - Update infrastructure
- `DELETE /api/infrastructure/:id` - Remove infrastructure
- `PUT /api/infrastructure/:id/approve` - Approve infrastructure
- **`POST /api/infrastructure/import`** - Import shapefile with automatic feature extraction and geometry preservation

### Query Parameters
- `ward` - Filter by ward ID or name
- `type` - Filter by infrastructure type
- `status` - Filter by status (active, maintenance, planned, inactive)
- `search` - Text search across names and descriptions

### Data Validation
- Zod schemas for runtime validation
- Drizzle-zod integration for database type safety
- Form validation using React Hook Form with Zod resolvers

## External Dependencies

### Core Libraries
- **@neondatabase/serverless**: Serverless PostgreSQL connection
- **drizzle-orm**: Type-safe database ORM
- **@tanstack/react-query**: Server state management
- **leaflet**: Interactive mapping library with geometry rendering
- **shapefile**: Server-side shapefile parsing and feature extraction
- **@turf/turf**: Geospatial analysis and geometry calculations
- **multer**: File upload handling for shapefiles
- **@radix-ui/***: Headless UI component primitives

### Development Tools
- **tsx**: TypeScript execution for development
- **esbuild**: Fast bundling for production
- **vite**: Development server and build tool
- **@replit/vite-plugin-***: Replit-specific development enhancements

### UI and Styling
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Component variant handling
- **clsx**: Conditional className utilities
- **lucide-react**: Icon library

## Deployment Strategy

### Development Environment
- **Development Server**: Vite dev server with HMR
- **Database**: Neon Database with development connection
- **Backend**: tsx for TypeScript execution
- **Environment**: Replit-optimized with banner integration

### Production Build
- **Frontend**: Vite build to `dist/public`
- **Backend**: esbuild bundling to `dist/index.js`
- **Database**: Drizzle migrations with `drizzle-kit push`
- **Static Assets**: Served from Express with fallback to SPA

### Database Management
- **Schema**: Centralized in `shared/schema.ts`
- **Migrations**: Drizzle Kit with PostgreSQL dialect (`npm run db:push`)
- **Connection**: Environment variable `DATABASE_URL` automatically configured
- **Seeding**: Automatic database seeding with sample data on startup
- **Spatial Support**: Full GeoJSON geometry storage and processing

### Security Considerations
- Environment variable validation for database connection
- Input validation using Zod schemas
- Role-based access control at API level
- SQL injection prevention through Drizzle ORM

### Monitoring and Logging
- Request logging middleware for API endpoints
- Error handling with status codes and messages
- Development-specific logging with timestamps
- Query response logging (truncated for readability)