# ANIMEFORGE AI

**Your Story. Your Vision. Your Anime.**

A premium workspace concept for independent storytellers to develop anime universes, plan scene-by-scene adaptations, and share stories with an audience.

## Prototype status

This repository currently contains a responsive Next.js App Router prototype with:

- **Creator Studio dashboard** with project cards, activity, and studio metrics.
- **Projects** view with search and project-creation modal.
- **Chapter workspace** for writing/pasting a chapter draft.
- **Storyboard** view with scene details and interactive per-scene approvals.
- **Anime Universe** discovery surface with genres, series cards, and continue-watching progress.

The current storyboard and catalog entries are sample UI data. Saving a chapter does not call an AI provider or create animation. No generated episode is represented as complete. Production integrations (authentication, database, file/object storage, story analysis, image/video/voice generation, rendering queue, and publishing) are not configured yet.

## Run locally

Requirements: Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Stack

- Next.js App Router + React 19
- TypeScript
- Custom responsive CSS and Lucide icons

## Production architecture direction

Build integrations behind typed service interfaces. A production rollout should add managed authentication and role-based permissions, PostgreSQL persistence, private object storage for manuscripts and media, background jobs for long-running generation, provider adapters for story analysis and media generation, and observability. Keep episode statuses explicit and only transition to completed/published after provider and rendering jobs report success. Store creator-owned source materials and preserve them when a provider fails.

## Product promise

Story fidelity comes first: generated screenplay/storyboard output should retain source dialogue and important story beats, make proposed changes reviewable, and let creators split long chapters rather than silently dropping events.
