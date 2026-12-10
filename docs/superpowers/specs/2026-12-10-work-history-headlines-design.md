# Work history: headline plus optional detail (short design)

## Intent
The work-history section is too dense for a skim (first role: 8 bullets of 40+ words). The first attempt (PR #16) added a one-line "highlight" to every bullet with click-to-expand. For short bullets (all of Kodexa, most of Stratpoint) the highlight repeats the full text, so "more" reveals nothing.

## Goals
- Every bullet reads in one line at a glance.
- A toggle appears only when expanding adds information (stack, counts, scope).
- Expanded text never restates the headline.
- Stay accurate: no new claims, no inflated titles or metrics.

## Non-goals / anti-goals
- No role-level "show more" (rejected approach B: top bullets would still be 40+ words).
- No toggle on a bullet that has nothing to add.
- No change to education, chat knowledge markdown, or the layout of the section.

## Approaches considered
- **A. Per-bullet headline + optional detail (chosen).** Toggle only where there is detail. Cost: copy is split by hand.
- B. Role-level "show N more". Simple, but the visible bullets stay long.

## Design
**Data.** In `portfolio.json`, each experience bullet becomes `{ "headline": "...", "detail": "..." }`; `detail` is optional. A bullet with no `detail` is a plain line with no toggle. Education bullets stay strings. The `highlights` array added in PR #16 is removed.

**One shared helper**, `bulletText(b)` = `headline` + (` ` + `detail` if present). Used by `api/_lib/ingest-utils.js` (so the chat index keeps the full text) and anywhere a single string is needed. `WorkEmbed` (chat card) shows headlines only; they read better in the compact card. Tests: ingest keeps full text; helper handles string and object.

**UI** (`Experience.jsx`, `index.css` from PR #16, reused): bullets with `detail` render the existing button + dashed detail panel; bullets without render as a normal `li`. `more +` label hidden under 600px as now.

**Sketch**
```
→ Built a Java Snowflake connector adapted from the S3 and Azure ones.
→ Trained ~150 invoice vendor formats for an OCR document parser.
→ Sole engineer on an executive coaching platform for a global outplacement firm.   MORE +
  ┌ 99.4% of 1,389 commits across nine months. 124 API routes, a 21-table Postgres
  └ schema (68 migrations, 99 RLS policies), three role-scoped portals. Next.js 15, Supabase. ~200 users.
```

## Copy (new; no em dashes, every fact from the existing bullets)

**Nuts and Bolts AI** (all 8 stay visible as headlines)
1. H: Full-stack and QA engineer on a creator-commerce platform that grew to 12,700+ accounts in 7 weeks.
   D: Proposed and ran the platform's first full-stack security audit: 18 verified findings, including two critical payment-integrity issues. Built the gated CI/CD database-migration pipeline now used for every production release and shipped the onboarding flow end to end. Next.js 16, React 19, FastAPI, Supabase, Stripe.
2. H: Built the end-to-end AI content pipeline for a legal-marketing platform.
   D: News ingestion across a curated source allow-list, LLM relevance ranking, multi-agent topic suggestion and cited long-form generation. Owned 56% of the production Python backend and merged 26 of 30 pull requests across five repositories. Flask, CrewAI, OpenAI, Perplexity, Supabase, React.
3. H: Wrote an 870-line back-testing harness for a non-deterministic AI news pipeline.
   D: It replays the pipeline day by day via a simulated-date parameter and measures day-over-day article overlap, giving reproducible, quantitative QA where there was one unrepeatable sample per day.
4. H: Sole engineer on an executive coaching platform for a global outplacement firm.
   D: 99.4% of 1,389 commits across nine months. 124 API routes, a 21-table Postgres schema with 68 migrations and 99 row-level-security policies, three role-scoped portals, calendar-OAuth scheduling and serverless PDF/DOCX reporting. Next.js 15, Supabase. About 200 users.
5. H: Lead front-end and platform engineer on a 12,000-user career-transition platform.
   D: Led the redesign across all 18 product sections and authored the design system. Found and closed a class of authorization weaknesses across the API surface with a guard that fails safe by default, and built the repository's first CI gate. Next.js 16, Payload CMS, PostgreSQL, Fly.io.
6. H: Lead frontend engineer on a Figma-to-code redesign of a live social watch-party platform.
   D: A 7-week full visual redesign shipped into a legacy React/Redux monorepo with an Electron desktop counterpart, without a rewrite. Also sole engineer on its real-time AI companion: a Gemini agent built as middleware in the app's own state layer that comments on video at exact timestamps in party chat, with no backend access.
7. H: Built the human-in-the-loop content review pipeline for an affiliate merchandise storefront.
   D: It gates every publish: data model, admin queue APIs, reviewer tooling and access control at the public API boundary. Also the transactional email system and six schema migrations against live user data. React 18 and Vite, Node serverless, Supabase. Delivered and handed off for client rollout.
8. Plain: Built every project with Claude Code as the primary development environment.

**Stratpoint Technologies**
1. H: ML screening tasks that secured a major client research partnership.
   D: Predictive modeling and computer-vision feature-matching pipelines, >95% model accuracy. Python, scikit-learn, OpenCV, AWS SageMaker.
2. Plain: Built a research-paper chat assistant with Gemini, LangChain and ReAct, connected to Semantic Scholar. Deployed to Hugging Face Spaces.
3. Plain: Set ML best practices through code reviews and documentation as the team grew from 4 to 13 engineers.

**Kodexa** (all plain)
1. Built a Java Snowflake connector adapted from the existing S3 and Azure connectors.
2. Trained ~150 invoice vendor formats for an OCR document parser.
3. Built Apache Superset dashboards that gave the largest client visibility into document-parsing model training.

## Calls I made (flag if wrong)
- All 8 Nuts and Bolts headlines stay visible (no role-level fold).
- Kodexa 2 drops "using regex-based annotation scripts" (still unconfirmed by Paolo's notes).
- Chat card shows headlines only; chat search index keeps full text.
- Same branch and PR (#16), superseding the highlights version.

## Left to the builder
Exact CSS tweaks; test file layout.
