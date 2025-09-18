# Overview

This is a secure messaging application built with React, Express, and PostgreSQL that features end-to-end encryption, PIN-based authentication, and a unique "panic mode" that disguises the chat interface as an educational quiz app. The application combines Firebase authentication with custom PIN verification and includes self-destructing messages for enhanced privacy.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The client uses React with TypeScript and implements a state-driven UI with multiple modes (auth, pin-setup, pin-verify, chat, quiz, settings). The application uses Wouter for routing and TanStack Query for data fetching. The UI is built with shadcn/ui components and styled with Tailwind CSS using a dark theme with glassmorphic design elements.

## Backend Architecture
The server follows a REST API pattern using Express.js with TypeScript. The architecture includes:
- Route handlers for user management, messaging, and authentication
- In-memory storage with interfaces designed for easy database migration
- Session-based authentication combined with Firebase authentication
- PIN verification system using bcrypt for password hashing

## Database Design
The schema uses Drizzle ORM with PostgreSQL and includes:
- Users table with Firebase UID integration and encryption keys
- Messages table with end-to-end encryption support and self-destruct timers
- Conversations table for managing chat participants
- Typing status tracking for real-time indicators
- Quiz progress tracking for the panic mode feature

## Authentication System
Implements a dual-layer authentication approach:
1. Firebase Authentication for primary user verification (Google, email, mobile)
2. Custom PIN system for app access with client-side key derivation
3. RSA-OAEP encryption key generation tied to PIN verification

## Encryption Architecture
Client-side end-to-end encryption using Web Crypto API:
- RSA-OAEP key pairs generated per user
- Public keys stored on server, private keys encrypted with PIN
- Messages encrypted before transmission and decrypted after receipt
- Self-destructing messages with configurable timers

## Panic Mode Feature
Unique security feature that transforms the chat interface into an educational chemistry quiz app when triggered, providing plausible deniability for users in sensitive situations.

# External Dependencies

## Database
- PostgreSQL via Neon Database (@neondatabase/serverless)
- Drizzle ORM for schema management and queries
- Connection pooling through connect-pg-simple for sessions

## Authentication Services
- Firebase Authentication for user management
- Firebase Firestore for real-time presence and typing indicators
- bcryptjs for PIN hashing and verification

## Frontend Libraries
- React with TypeScript for the UI framework
- TanStack React Query for server state management
- Framer Motion for animations and transitions
- Radix UI primitives via shadcn/ui for accessible components
- Tailwind CSS for styling and responsive design

## Development Tools
- Vite for build tooling and development server
- ESBuild for production bundling
- TypeScript for type safety across the stack
- Replit-specific plugins for development environment integration