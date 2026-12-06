# CWS shared skills

Agent skills for running Cicero Web Studio, written once and used by both Claude and
ChatGPT/Codex. Each skill is a folder with a `SKILL.md` (YAML frontmatter with `name` and
`description`, then instructions), following the open Agent Skills format.

## Skills

| Skill | Journey stage | What it does |
| --- | --- | --- |
| `lead-angle-check` | Win · prospect | Checks a lead's Google profile, site and social and picks the sales angle. Send mode drafts the free 10-minute Google profile check. |
| `cws-follow-up` | Win · outreach | Drafts warm follow-ups: replies, post-call recaps, stalled proposals. The cold Day 0/4/10 sequence stays in CWS OS Sales. |
| `negocio-listo-proposal` | Close | Proposal mode: call notes to a one-page proposal. Yes mode: same-day agreement + $300 setup message, then the payment confirmation. |
| `new-client-setup` | Onboard | Creates or reconciles the client in CWS OS, Drive (status doc, SEO profile) and review pages. |
| `client-care` | Onboard → Renew | Builds the weekly/monthly care to-dos from each agreement: payment checks, reports, check-ins, renewals, upsells. |
| `client-design-picker` | Brand and discovery | Builds the client's design review page. |
| `client-picks` | Brand and discovery / Build | Turns the client's review answers into a change list, reply draft and tasks. |
| `client-seo-plan` | Launch | Client-facing SEO plan: first 90 days, seasons, how we measure. |
| `local-seo-sprint` | Launch / Monthly care | One-time local SEO setup sprint and the monthly cycle. |
| `monthly-seo-checkup` | Monthly care | Monthly results, one fix, short client report. |
| `client-update` | Any | Turns a client's `00 STATUS.md` into a short plain-language update (ES/EN). |
| `handoff` | Any | End-of-session summary into the client's `00 STATUS.md`. |

The journey stages match the **Client journey** checklist on each project page in CWS OS
Operations (`shared/client-journey.js`). Each checklist step names the skill that does it.

Nothing reaches a client or the public without Tulio: skills draft messages and he sends them. A few (`new-client-setup`, `client-care`) also write internal records in CWS OS, Drive or Calendar, exactly as their steps describe. None charge or publish.

## Where each tool reads them

- **Claude Code**: `.claude/skills` → symlink to `skills/`
- **Codex**: `.agents/skills` → symlink to `skills/`
- **Claude app (claude.ai)**: upload each skill folder as a zip in Settings. Re-upload after edits.
- **ChatGPT desktop app**: add the skill folders from this repo. ChatGPT web and mobile only
  see skills bundled in a plugin.

## Adding a skill

1. Create `skills/<kebab-name>/SKILL.md` with `name` (same as the folder) and a
   `description` that says exactly when to use it.
2. Keep instructions tool-neutral: describe what to read and do, not one assistant's tool names.
3. Keep it draft-only unless Tulio explicitly approves an action (sending, publishing, spending).
4. **This repo is public.** No client names, contact details, prices off the public page,
   credentials or other private data in skill files.
5. Log the change in `docs/project-log.md`.
