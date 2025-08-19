# SkillBridge

A modern Next.js app with Supabase email/OTP auth, AI-powered resume generator using Gemini, and job guidance chat. Styled with TailwindCSS. Deploys on Vercel without extra config.

## Features
- Supabase authentication (email OTP magic link)
- **AI-powered resume generation** using Google Gemini API
- Job guidance Q&A (`/api/guidance`)
- Tailwind UI with clean, accessible design
- Download generated resumes as text files

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Create `.env.local` with your API keys:

```bash
# Supabase (required for auth)
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Gemini AI (optional - for AI resume generation)
GEMINI_API_KEY=your_gemini_api_key
```

3. Run the development server:

```bash
npm run dev
```

Open `http://localhost:3000`.

## AI Resume Generation

The resume generator uses Google's Gemini AI to create professional, tailored resumes:

- **With Gemini API**: Generates intelligent, role-specific resumes using AI
- **Without Gemini API**: Falls back to template-based generation
- **Job Description**: Optional field to tailor resume to specific job postings
- **Download**: Save generated resumes as text files

### Getting a Gemini API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the key and add it to your `.env.local`

## Auth
- Click "Login" and enter your email. A magic link will be sent via Supabase.
- Once logged in, the header shows "Welcome, {email}" and a Logout button.

## API Routes
- `POST /api/resume` — body: `{ name, skills, job_type, job_description? }` → returns `{ resume: string, generated: boolean }`
- `POST /api/guidance` — body: `{ question }` → returns `{ answer: string }`

## Deploy on Vercel
- Push to GitHub and import the repo into Vercel.
- Set the same env vars in Vercel Project Settings → Environment Variables.
- Build command: `next build` (default). No extra config required.

## Tech Stack
- Next.js App Router, TypeScript
- Supabase JS client
- Google Gemini AI API
- TailwindCSS
