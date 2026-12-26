# TogetherWe

**Live site:** _add your deployed client URL here before submission_

TogetherWe is a Social Development Events Platform where users can create,
join, and track community service events in their local area — winter clothes
distribution, clean-up drives, plantation days, donation campaigns, and more.

## Features

- Browse upcoming community events in a responsive card grid, with a home page showing the 6 nearest upcoming events from the database
- View full event details on a public page and join events after logging in, with duplicate-join protection
- Create events with title, description, type, thumbnail, location, and a future-only date, stored with the creator's email
- Manage your own events from a private dashboard with update and delete, enforced owner-only on the server
- See all events you joined, sorted by event date, on a private Joined Events page
- Email/password authentication plus Google and GitHub social login through BetterAuth, with password validation (uppercase, lowercase, 6+ characters)
- JWT-protected private APIs: the client sends a Bearer token that the server verifies before create, join, joined, manage, update, and delete
- Light/dark theme toggle, loading skeletons, toast notifications, and a fully responsive DaisyUI design

## Tech stack

- **Frontend:** Next.js (App Router), React, Tailwind CSS, DaisyUI
- **Authentication:** BetterAuth client with JWT plugin
- **Backend:** Express + MongoDB (separate server repository)

## Run locally

```bash
npm install
cp .env.example .env.local   # set your server URL
npm run dev
```

## Environment variables

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:5000
```

Both point at the deployed TogetherWe server in production.
