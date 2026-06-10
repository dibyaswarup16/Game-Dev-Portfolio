# Dibya Swarup Mohalik Game Developer Portfolio

Professional portfolio website for Dibya Swarup Mohalik, an AI-assisted game developer and creator of Rush Horizon.

## Tech Stack

- Next.js
- TypeScript
- Tailwind CSS
- Framer Motion
- GSAP-ready project setup
- Three.js / React Three Fiber background
- Local placeholder admin dashboard

## Run The Full Next.js App

Install Node.js from https://nodejs.org if `npm` is not available in your terminal.

```bash
npm install
npm run dev
```

Then open:

```text
http://localhost:3000
```

## Admin Dashboard

Login:

```text
http://localhost:3000/admin/login
```

Dashboard:

```text
http://localhost:3000/admin/dashboard
```

Temporary development credentials are stored in `lib/adminAuth.ts`. The dashboard is guarded by localStorage for now. For real authentication, database storage, and uploads, connect Supabase Auth, Firebase Auth, or NextAuth later.

The editable mock database lives under this localStorage key:

```text
dibya-portfolio-cms
```

The public website reads from the same key, so saved admin changes update the visible portfolio content without touching code.

## Preview

Because this local shell could not run npm, a static visual preview is also included:

```text
preview.html
```

Static admin preview:

```text
admin-preview.html
```
