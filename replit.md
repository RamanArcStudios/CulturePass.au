# CulturePass

## Overview
CulturePass is a global culture and community platform designed to connect people through events, organizations, venues, and services. Starting with the Malayalee community in Sydney, Australia.

**Current State:** MVP web application with District-style homepage, horizontal scroll sections, PWA support, mobile bottom nav, rich seed data.

## Recent Changes
- 2026-02-21: District-style homepage with horizontal scroll sections by category (Featured, Festivals, Music, Arts, Food, Workshops, Community)
- 2026-02-21: PWA manifest + service worker for mobile install support
- 2026-02-21: Mobile bottom navigation bar (Home, Explore, Tickets, Profile)
- 2026-02-21: 14 diverse events seeded across 6 categories with ticket types
- 2026-02-21: Reusable HorizontalScroll component with scroll buttons
- 2026-02-21: Initial MVP built with event management, ticketing, organization dashboard, admin analytics

## Project Architecture
- **Frontend:** React + Vite + TailwindCSS + Shadcn UI + Recharts
- **Backend:** Express + Drizzle ORM + PostgreSQL
- **Routing:** wouter (frontend), Express (backend)
- **Forms:** react-hook-form + zod validation
- **Database:** PostgreSQL (Neon-backed via Replit)

### Key Files
- `shared/schema.ts` - Drizzle table definitions (users, organizations, events, tickets, businesses, venues)
- `shared/routes.ts` - API contract with Zod validation
- `server/routes.ts` - Express route handlers + seed data
- `server/storage.ts` - Database storage layer
- `server/db.ts` - Database connection

### Role System
- `user` - Public event discovery, ticket purchase
- `organization` - Event creation, ticket sales management
- `admin` - Platform stats, event approval, business approval

## User Preferences
- Design: Minimal, Dieter Rams inspired (white bg, black typography, 8px spacing, soft shadows)
- City Focus: Sydney first, multi-city scalable
- Community: Malayalee diaspora, expandable to multicultural

## Integrations
- **Stripe:** User dismissed connector setup on 2026-02-21. Stripe integration not yet configured. When ready, user can set up via Replit connector or provide API keys manually.
- **Authentication:** Currently using mock auth. Can be upgraded to Replit Auth when needed.
