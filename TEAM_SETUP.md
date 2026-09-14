# Local Setup Guide

This project uses one shared Supabase database. Each teammate needs a local `.env.local` file, but nobody should commit that file or share its secret values publicly.

## 1. Install and start the project

From the project root, run:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## 2. Add local Supabase settings

Create `.env.local` beside `package.json`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
ADMIN_USER=admin
ADMIN_PASSWORD=choose-a-local-admin-password
```

Get the first two values from the project owner or from **Supabase > Project Settings > API**. Use the public anon key. Never put a `service_role` key in a `NEXT_PUBLIC_` variable.

Restart `npm run dev` after creating or changing `.env.local`.


Validate the local setup with:

```bash
npm run lint
npm run build
```
