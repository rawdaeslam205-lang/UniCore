# UNICORE — React conversion

This version mounts the existing UNICORE HTML pages inside a React/Vite application. The original page markup and CSS files are retained; CSS files were copied without redesign or restyling. Existing JavaScript page behavior and Supabase queries are reused through page-specific module loading.

## Requirements
- Node.js 18.18+ (Node 20 LTS recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite. The default route opens the login page. You can also open pages directly, for example `/Pages/dashboard.html`.

## Production build
```bash
npm run build
npm run preview
```

## Supabase
The existing Supabase project URL and publishable client key are retained in `src/legacy/supabase/supabase.js`. This browser key is designed to be public; access control must be enforced with Supabase Row Level Security policies. Never put a `service_role` key in frontend code.

The current source ZIP contains Supabase frontend integration but does **not** contain the Flask backend or SQLite database described in the old README. The React conversion therefore keeps the existing Supabase Auth and database access; it does not recreate a missing Flask backend. Any tables, RPC functions, storage buckets, and RLS policies must already exist in the connected Supabase project.

## Project layout
- `src/main.jsx` — React application shell and page routing/legacy markup mounting
- `src/legacy/Pages/` — original HTML pages
- `src/legacy/JS/` — original page JavaScript (plus small React compatibility changes)
- `src/legacy/supabase/` — Supabase client
- `public/CSS/` — original CSS files, unchanged
- `public/assets/` — original images and icons

## Notes
- The HTML is rendered by React's application shell while preserving the original markup. This is a compatibility-first migration to avoid changing visual layout and existing DOM-driven features under time pressure; it is not a full JSX rewrite of every individual HTML element.
- Test each authenticated page against the live Supabase project. Database access depends on the existing schema and RLS policies.
