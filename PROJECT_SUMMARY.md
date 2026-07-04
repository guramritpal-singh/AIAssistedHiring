# HireAI — Project Summary

**Date:** July 4, 2026
**Project Directory:** `D:\Workstation\Claude\AIAssistedHiring\hiringapp`
**Stack:** Next.js 16.2.10 · TypeScript · Tailwind CSS · lucide-react

---

## What We Built

An autonomous AI recruitment web application for small-to-medium businesses — a single unified platform replacing fragmented hiring tools. Based on the vision in `Claude.md.txt`, the app covers the full hiring workflow from job posting through candidate sourcing, AI-led screening, shortlisting, and scheduling.

---

## Finished Tasks

### 1. Project Scaffolding
- Ran `create-next-app` with TypeScript, Tailwind CSS, ESLint, and the App Router
- Installed `lucide-react` (icons) and `clsx` (class utilities)
- Confirmed Next.js 16.2.10 conventions (async `params`, `PageProps`/`LayoutProps` helpers)

### 2. Global Layout & Navigation (`app/layout.tsx`, `app/globals.css`)
- Root layout wraps all pages with a persistent sidebar
- Custom CSS variables for brand colors, card styles, badge utilities
- Sidebar shows AI agent live-status indicator with animated pulse

### 3. Sidebar Component (`components/Sidebar.tsx`)
- Client component using `usePathname` for active route highlighting
- Navigation links: Dashboard, Jobs (badge: 5), Candidates (badge: 48), Interviews (badge: 12), Shortlist, Outreach, Settings
- "AI Agent Active — Sourcing 3 roles · 24/7" status panel at the bottom

### 4. Header Component (`components/Header.tsx`)
- Reusable top bar with page title, search input, notification bell, and user avatar

### 5. Dashboard (`app/page.tsx`)
- 4 metric cards: Active Jobs, Candidates in Pipeline, Interviews Scheduled, Avg. Time to Hire
- Active jobs table with dept, candidate count, pipeline stage, and AI match score bar
- AI Activity feed with timestamped agent actions
- AI Agent Status banner (live indicator, current activity summary)

### 6. Jobs Page (`app/jobs/page.tsx`) — Client Component
- Filter tabs: All / Active / Closed
- Job cards showing title, department, type, location, salary range, posted date, candidate count, must-have skill tags, and pipeline stage badge
- "Post New Job" modal with plain-English role description input, department/type dropdowns, location selector, and AI posting explanation

### 7. Candidates Page (`app/candidates/page.tsx`) — Client Component
- Kanban-style pipeline with 6 columns: Sourced → Applied → Screening → Interview → Shortlisted → Hired
- Candidate cards showing avatar initials, match score color-coded badge, name, role, and top skills
- Slide-in detail panel on card click: match score, star rating, contact info, skills, AI assessment note, action buttons (Schedule Interview / Send Outreach)

### 8. Interviews Page (`app/interviews/page.tsx`) — Client Component
- Summary stats: Total, Completed, In Progress, Avg AI Score
- Interview queue table with candidate, role, date/time, duration, type (AI-led), status badge, and score gauge
- Circular SVG score gauge with color grading (green/blue/amber/red)
- Slide-in review panel: score gauge, Strengths, Watch Points, AI Summary, action buttons (Shortlist / Schedule Meet & Greet / Archive)

### 9. Shortlist Page (`app/shortlist/page.tsx`) — Client Component
- Ranked candidate cards with gold/silver/bronze/blue rank badges
- Per-candidate score bars: Technical, Cultural, Communication, Interview
- AI Match % with star rating
- Trophy icon for #1 ranked candidate
- Schedule and Outreach quick-action buttons inline
- Slide-in AI scorecard panel with full breakdown, AI recommendation text, and action buttons (Schedule / Outreach / Extend Offer)

### 10. Outreach & Scheduling Page (`app/outreach/page.tsx`) — Client Component
- Stats: Emails Sent, Open Rate, Reply Rate, Meetings Booked
- Outreach list with candidate, status badge (Sent / Opened / Replied / Scheduled / Draft), timestamp, and message preview
- Meet & Greets calendar list: date, time, duration, format (Video / Phone / In-Person), confirmed/pending status
- "Compose Outreach" modal with candidate selector, channel (Email/LinkedIn), tone picker, key-points textarea, and AI personalization note

### 11. Settings Page (`app/settings/page.tsx`) — Client Component
- Company Profile: name, industry, size, culture description
- AI Agent Settings: toggles for auto-sourcing, auto-interviews, auto-outreach; numeric thresholds
- Job Board Integrations: LinkedIn (connected), Indeed (connected), Glassdoor, Lever (connect buttons)
- Notifications: per-event toggle controls
- API Key display with regenerate button
- Team seat management with invite button
- Typed discriminated union (`Field` type) to handle toggle/select/text/textarea fields with full TypeScript safety

### 12. Build Verification
- `npm run build` passes with zero TypeScript errors
- All 10 routes compiled and statically prerendered
- Route manifest: `/`, `/candidates`, `/interviews`, `/jobs`, `/outreach`, `/settings`, `/shortlist`, `/_not-found`

---

## File Structure

```
hiringapp/
├── app/
│   ├── globals.css
│   ├── layout.tsx           ← Root layout with Sidebar
│   ├── page.tsx             ← Dashboard
│   ├── jobs/page.tsx
│   ├── candidates/page.tsx
│   ├── interviews/page.tsx
│   ├── shortlist/page.tsx
│   ├── outreach/page.tsx
│   └── settings/page.tsx
├── components/
│   ├── Sidebar.tsx
│   └── Header.tsx
├── package.json
└── tsconfig.json
```

---

## How to Run

```bash
cd D:\Workstation\Claude\AIAssistedHiring\hiringapp
npm run dev
# Open http://localhost:3000
```

---

## Next Steps

### Immediate (UI Polish)
- [ ] Add a dark mode toggle (CSS variables are already set up for it)
- [ ] Make the Kanban board drag-and-drop (e.g., `@dnd-kit/core`)
- [ ] Add responsive/mobile layout breakpoints
- [ ] Add loading skeletons for async data states
- [ ] Add empty-state illustrations for zero-candidate views

### Data & Backend
- [ ] Set up a database (PostgreSQL via Prisma or Supabase) to replace mock data
- [ ] Build API route handlers (`app/api/jobs/route.ts`, `app/api/candidates/route.ts`, etc.)
- [ ] Add authentication (NextAuth.js or Clerk) — protect all routes
- [ ] Implement real job board API integrations (LinkedIn, Indeed)

### AI Features
- [ ] Integrate Claude API to auto-generate job descriptions from plain-English input
- [ ] Wire up AI interview conductor (voice/text via Anthropic or Vapi)
- [ ] Build the AI scoring engine for candidate ranking
- [ ] Implement AI-personalized outreach email generation using Claude
- [ ] Add the agent feedback loop: re-score candidates based on hiring manager feedback

### Candidate Sourcing
- [ ] Integrate a candidate data provider (e.g., Apollo, Hunter.io, or LinkedIn Recruiter API)
- [ ] Build passive candidate search / outbound sourcing flow

### Scheduling
- [ ] Connect Google Calendar / Outlook for real scheduling
- [ ] Add automated reminder emails/SMS via SendGrid or Twilio

### Infrastructure
- [ ] Set up environment variables (`.env.local`) for API keys
- [ ] Deploy to Vercel (one `vercel --prod` from the `hiringapp` folder)
- [ ] Add error boundaries and a proper `not-found.tsx` page
