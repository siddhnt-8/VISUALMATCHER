# Visual Product Matcher

## Overview

A visual search application that allows users to upload images or provide image URLs to find similar products. The system analyzes uploaded images and returns matching products with similarity scores, filtering capabilities, and detailed product information. Built as a full-stack web application with React frontend and Express backend.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Components**: Shadcn/ui component library with Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens and CSS variables
- **State Management**: TanStack Query for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express framework
- **Language**: TypeScript with ES modules
- **Development**: Hot reloading with tsx for development server
- **Build Process**: esbuild for production bundling
- **File Uploads**: Multer middleware for handling multipart form data with 10MB size limit and image file filtering

### Data Layer
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Development Storage**: In-memory storage implementation for development/testing
- **Database Schema**: Three main tables - products, searches, and search_results with UUID primary keys

### Key Features
- **Image Upload**: Support for both file uploads and image URLs
- **Visual Search**: AI-powered similarity matching (mock implementation with planned integration for production AI services)
- **Product Filtering**: Multi-dimensional filtering by similarity score, category, price range, and brand
- **Responsive Design**: Mobile-first approach with responsive grid and list view modes
- **Real-time Search**: Dynamic filtering and sorting of search results

### API Architecture
- **RESTful Design**: Clean API endpoints for products, searches, and file uploads
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes
- **Request Logging**: Custom middleware for API request/response logging
- **CORS Support**: Configured for cross-origin requests

## External Dependencies

### Core Technologies
- **Neon Database**: Serverless PostgreSQL database hosting
- **Drizzle ORM**: Type-safe database toolkit and ORM
- **Radix UI**: Headless UI components for accessibility and behavior
- **TanStack Query**: Data fetching and caching library

### Development Tools
- **Vite**: Fast build tool and development server
- **Replit Integration**: Development environment with cartographer plugin and runtime error overlay
- **TypeScript**: Static type checking across the entire stack

### Planned Integrations
- **Cloud Storage**: For production image storage (referenced but not implemented)
- **AI Vision Services**: Google Vision API or similar for production similarity analysis
- **Session Management**: PostgreSQL session store with connect-pg-simple

### UI and Styling
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library for consistent iconography
- **Class Variance Authority**: For component variant management
- **Date-fns**: Date manipulation and formatting utilities

### File Processing
- **Multer**: Multipart form data handling for file uploads
- **Image Processing**: Basic validation and size limits (extensible for advanced processing)