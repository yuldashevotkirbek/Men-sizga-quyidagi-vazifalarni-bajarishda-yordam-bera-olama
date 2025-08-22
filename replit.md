# Overview

This is a 3D platformer game built with React Three Fiber and Express.js. The project features a full-stack architecture with a React frontend that renders an interactive 3D game where players navigate through platforms to reach a goal, and an Express backend prepared for API endpoints and database integration.

The game includes physics-based movement, collision detection, audio management, and a modern UI built with shadcn/ui components. The project is structured as a monorepo with shared TypeScript schemas and uses Drizzle ORM for database operations.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **React Three Fiber**: Powers the 3D game engine with WebGL rendering
- **State Management**: Zustand stores handle game state, audio management, and platformer mechanics
- **UI Framework**: shadcn/ui components built on Radix UI primitives with Tailwind CSS styling
- **Build System**: Vite with TypeScript, supports GLSL shaders and 3D asset imports
- **3D Features**: React Three Drei utilities for camera controls, lighting, and post-processing effects

## Backend Architecture
- **Express.js Server**: RESTful API server with middleware for JSON parsing and request logging
- **Storage Layer**: Abstract storage interface with in-memory implementation, designed for easy database integration
- **Development Integration**: Vite middleware integration for hot module replacement during development
- **Build Process**: esbuild bundles the server for production deployment

## Game System Design
- **Physics Engine**: Custom physics implementation with gravity, collision detection, and player movement
- **Level Design**: Predefined platform layouts stored as configuration data
- **Audio System**: HTML5 Audio with mute/unmute functionality and sound effect management
- **Input Handling**: Keyboard controls with customizable key mappings for movement and game actions

## Data Storage Solutions
- **Database**: PostgreSQL configured through Drizzle ORM with migration support
- **Connection**: Neon Database serverless PostgreSQL for cloud deployment
- **Schema Management**: Shared TypeScript schemas between frontend and backend with Zod validation
- **Session Storage**: Connect-pg-simple for PostgreSQL-backed session management (configured but not yet implemented)

## Development Tools
- **TypeScript**: Strict type checking across the entire codebase with path mapping for imports
- **Hot Reload**: Development server with runtime error overlay and automatic rebuilds
- **Code Organization**: Monorepo structure with client, server, and shared directories
- **Asset Pipeline**: Support for 3D models (GLTF/GLB), audio files, and shader files

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL database with connection pooling
- **Drizzle ORM**: Type-safe database operations with automatic migration generation

## 3D Graphics Libraries
- **React Three Fiber**: React renderer for Three.js enabling declarative 3D scene composition
- **React Three Drei**: Essential helpers for cameras, controls, lighting, and post-processing
- **Three.js**: Core 3D graphics library for WebGL rendering

## UI Component Libraries
- **Radix UI**: Unstyled, accessible component primitives for dialogs, dropdowns, and form controls
- **Tailwind CSS**: Utility-first CSS framework with custom design system integration
- **Lucide React**: Icon library providing consistent iconography throughout the application

## Development Infrastructure
- **Vite**: Fast build tool with hot module replacement and optimized production builds
- **PostCSS**: CSS processing with Tailwind CSS and Autoprefixer plugins
- **TypeScript**: Static type checking with strict configuration and path mapping

## State Management
- **Zustand**: Lightweight state management with TypeScript support and middleware integration
- **TanStack Query**: Server state management for API data fetching and caching

## Audio Management
- **HTML5 Audio API**: Native browser audio with programmatic control for background music and sound effects