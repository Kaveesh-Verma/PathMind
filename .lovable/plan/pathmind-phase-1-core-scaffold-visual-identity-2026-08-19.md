# PathMind — Phase 1: Core Scaffold + Visual Identity

An AI-powered personalized learning path recommender. Phase 1 delivers the backend data model, seeded Java-backend skill graph, auth, and the three core screens with the final visual identity.

## Backend (Lovable Cloud)

Enable Lovable Cloud (Postgres + Auth), email/password sign-in only, no social providers.

Tables, exactly as specified:
- `skill_nodes` — domain, name, description, effort_hours, is_required, market_weight (default 0.5)
- `skill_edges` — from_node_id, to_node_id, weight (default 1.0)
- `learner_skill_state` — user_id, skill_node_id, p_mastery (default 0.1), observation_count, last_practiced_at
- `diagnostic_items` — skill_node_id, question_text, options (jsonb), correct_option_id, difficulty
- `learner_responses` — user_id, skill_node_id, item_id, correct, created_at
- `learner_constraints` — user_id (pk), goal_node_id, daily_time_minutes, deadline_date, completed_courses
- `plan_history` — user_id, created_at, trigger, summary, reasoning, node_snapshot (jsonb)

Access rules: the graph content (`skill_nodes`, `skill_edges`, `diagnostic_items`) is readable by any signed-in learner. All learner-owned tables are strictly private — a user can only read and write their own rows.

Seed data in the migration:
- The 16 nodes with the exact names, effort hours, and required flags given, plus a short description per node.
- The 16 edges with the given soft weights (0.6 REST→Spring Boot, 0.4 Concurrency→Spring Boot, 0.5 Spring Boot→Docker, 0.5 Docker→Capstone; the rest 1.0).
- 3–5 real multiple-choice questions each at difficulty 0.2 / 0.5 / 0.8 for: Java Syntax Basics, OOP Design Principles, Multithreading & Concurrency, SQL Fundamentals, REST API Design, Spring Boot.

## Visual identity

- Dark theme by default: background `#0A0A0F`, surfaces `#1A1A24` / `#2A2A38`, muted text `#6B6B7D`.
- One accent (indigo `#6366F1`) reserved for the primary CTA, the recommended node, and active states. Nothing else uses it.
- Inter, with a sharp weight jump between headlines and body, 1.6+ line-height on paragraphs.
- No card grids, no admin-template chrome, no leaderboards/badges/streaks/certificates anywhere.

## Screens

**1. Landing / Goal input (`/`)**
Headline plus a textarea "What do you want to become?" with placeholder "Become a Java Backend Developer". Onboarding below it: ~10 checkboxes of plausible completed courses (Intro to Java, Git Basics, SQL for Beginners, etc.), a daily-minutes input, and a deadline date picker. Submit creates/updates `learner_constraints` (goal = the capstone node) and routes to the diagnostic. Unauthenticated visitors sign up / sign in first on `/auth`.

**2. Diagnostic probe (`/diagnostic`)**
One question at a time, drawn from the six probed nodes, mixed difficulty. Slim progress bar labelled "Calibrating your profile...". Each answer writes a `learner_responses` row and bumps the node's `learner_skill_state` (observation count, simple mastery update). After 6–8 questions, routes to the dashboard.

**3. Dashboard (`/dashboard`)**
Two panels. Left (60%+ of viewport on desktop) is the skill graph: circles sized by effort hours, curved edges with arrowheads, soft edges (weight < 1.0) dashed and lighter, hover lifts a node and highlights its edges. Node fill by mastery — gray no data, red <0.4, yellow 0.4–0.7, green >0.7 — with locked nodes (unmet required prerequisites) dimmed.
Right panel: "Next recommended step" card for the first unmastered node whose required prerequisites are satisfied, with tabs "Why" (placeholder, wired in Phase 4) and "Plan History" (this user's `plan_history` rows, newest first).

## Technical notes

- Graph layout is computed client-side from the edge list (layered topological layout) and rendered as inline SVG — no charting library, so node sizing, curved paths, arrowheads, and hover states stay fully controlled.
- Data reads go through the app's server functions with per-user access enforced in the database; learner writes happen from the signed-in session.
- Auth-required screens (`/diagnostic`, `/dashboard`) sit behind the protected route layout; `/` and `/auth` are public.
- Recommendation logic in Phase 1 is deterministic (prerequisite satisfaction + mastery threshold + effort ordering). Scoring, explanations, and replanning come in later phases.
