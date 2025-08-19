# SkillBridge

A minimal Next.js app with Supabase email/OTP auth, a resume generator, and job guidance chat. Styled with TailwindCSS. Deploys on Vercel without extra config.

## Features
- Supabase authentication (email OTP magic link)
- Resume generation form (`/api/resume`)
- Job guidance Q&A (`/api/guidance`)
- Tailwind UI with large, accessible buttons

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Create `.env.local` with your Supabase keys:

```bash
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

3. Run the development server:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Auth
- Click "Login" and enter your email. A magic link will be sent via Supabase.
- Once logged in, the header shows "Welcome, {email}" and a Logout button.

## API Routes
- `POST /api/resume` — body: `{ name, skills, job_type }` → returns `{ resume: string }`
- `POST /api/guidance` — body: `{ question }` → returns `{ answer: string }`

## Deploy on Vercel
- Push to GitHub and import the repo into Vercel.
- Set the same env vars in Vercel Project Settings → Environment Variables.
- Build command: `next build` (default). No extra config required.

## Tech Stack
- Next.js App Router, TypeScript
- Supabase JS client
- TailwindCSS
