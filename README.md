# MCC All Stars — Next.js Club Management App

A starter Next.js + Supabase project for managing players, matches and tournaments for a football club. This scaffold includes role-based dashboards (Admin / Coach / Player), player profiles, match tracking and a seed script to add sample data.

## Features

- User roles: **admin**, **coach**, **player** (role-based page access)
- Player profiles with photo, stats, attendance and dues status
- Match & tournament management: record matches, results, and player performance
- Admin and Coach dashboards for managing players and matches
- Tailwind CSS with a sky-blue themed UI
- Supabase integration for auth & database

## Quick setup (local)

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a Supabase project and add the following tables (example schema exists in `scripts/seed.js` comments):
   - `profiles` (id PK, role)
   - `players` (id PK, name, jersey, position, photo, stats jsonb, dues)
   - `tournaments`, `matches`, `performances`, `attendance`
3. Add env vars in `.env.local`:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_service_role_key # for seeding only
   ```
4. Seed sample data (optional):
   ```bash
   npm run seed
   ```
5. Run dev server:
   ```bash
   npm run dev
   ```

## Deploying

- This project is Vercel-ready (ensure env vars are added to the Vercel dashboard).

## Notes

- This scaffold focuses on structure and sample implementations. Extend role checks, form validation and add server-side access controls before production.
- For production, make sure to restrict server-side operations to the service role key and secure any admin endpoints.

---

## Management pages

- Admin dashboard: `/dashboard/admin` (quick links to Players, Matches, Tournaments)
- Players management (admin/coach): `/dashboard/players`
- Matches management (admin/coach): `/dashboard/matches`
- Player self-dashboard (player): `/dashboard/player`

## Sample seed route (dev)

- There's a server API route `POST /api/seed` which uses the service role key (`SUPABASE_SERVICE_ROLE_KEY`) to insert sample data. Use this only for development.

If you want, I can now add more complete CRUD pages for players and matches, refine the role guard to use a global Auth provider, or create a simple UI for collecting attendance and dues — what would you like next?
