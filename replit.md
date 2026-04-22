# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Contains the Tabibi (طبيبي) medical app — a React Native / Expo mobile application for the Algerian healthcare market.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5 (api-server artifact)
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **Mobile**: React Native + Expo (expo-router)

## Artifacts

### طبيبي (Tabibi) — Mobile App (`artifacts/tabibi`)
- **Type**: Expo (React Native)
- **Preview path**: `/`
- **Stack**: Expo Router, AsyncStorage, expo-location

**Screens:**
- `app/onboarding.tsx` — 3-step onboarding (name/age/phone + GPS location)
- `app/(tabs)/index.tsx` — Home with doctors/hospitals/labs tabs + specialty shortcuts
- `app/(tabs)/appointments.tsx` — Appointments management
- `app/(tabs)/profile.tsx` — User profile & stats
- `app/search.tsx` — Search/filter by specialty, sort by distance/rating
- `app/doctor/[id].tsx` — Doctor detail with hours, location, booking
- `app/hospital/[id].tsx` — Hospital detail
- `app/lab/[id].tsx` — Lab detail with services
- `app/booking/[id].tsx` — Appointment booking (date/time picker + notes)
- `app/specialties.tsx` — All medical specialties grid

**Key files:**
- `constants/colors.ts` — Teal medical theme (light + dark)
- `constants/data.ts` — Mock data: doctors, hospitals, labs, specialties
- `context/AppContext.tsx` — Global state with AsyncStorage persistence
- `components/DoctorCard.tsx` — Doctor list card with favorites
- `components/HospitalCard.tsx` — Hospital card
- `components/LabCard.tsx` — Lab card
- `components/SearchBar.tsx` — Reusable search input
- `components/RatingStars.tsx` — Star rating display

### API Server (`artifacts/api-server`)
- **Type**: Express + TypeScript backend
- **Preview path**: `/api`

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

## User Preferences

- App in French/Arabic for Algerian market
- Teal (#0891b2) as primary color for medical branding
- GPS-first approach for finding nearby providers

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
