---
name: "handoff"
description: "End-of-chat handoff for a CWS client project: summarize decisions and work done, update the client's 00 STATUS.md in Google Drive, and list next steps by chat."
---

# Handoff

Run at the end of a chat (or when a chat gets long) so the next chat in this client project starts clean from the status doc instead of old chat history.

## Steps

1. **Find the status doc.** It lives in the client's Google Drive folder: `Clients/<Business Name>/00 STATUS.md` (studio account info@cicerowebstudio.xyz). Find the folder by `client_projects.links.drive_folder`, else by name. If it exists, read it. If not, check for an older `status.md` in this claude.ai Project's docs and use it as the starting point (one-time migration); otherwise you'll create it in step 4.

2. **Review this chat.** Pull out only what matters going forward:
   - Decisions made (and by whom — Tulio, the client, or a suggestion still pending)
   - Work completed (files, artifacts, links, payments, accounts set up)
   - Open questions waiting on the client or on Tulio
   - Blockers or risks (scope changes, missing materials, unpaid invoices)
   Separate facts from suggestions: only record something as "decided" if Tulio or the client actually decided it.

3. **Merge into the status doc.** Update existing sections rather than appending a log. Move finished items out of "Next steps" into "Done". Keep it short — the whole doc should stay readable in under 2 minutes. Drop detail that no longer matters.

4. **Write the doc** back to `00 STATUS.md` in the client's Drive folder (overwrite the same file, don't create a copy; if the Drive connector can't write, give Tulio the full file to upload), using this structure:

```
# [Client name] — Status
Last updated: [date]

## Snapshot
One or two lines: where the project stands right now.

## Key facts
- Client, business name, contact, plan/price, agreement status

## Decisions
- [date] Decision — who decided

## Done
- [date] What was completed (+ link if any)

## Open questions
- Question — waiting on [client / Tulio]

## Next steps
- [ ] Task — suggested chat: [chat name]

## Links
- Agreement, artifacts, payment plan, socials, domain
```

5. **Reply to Tulio** with a short summary (casual tone, concise):
   - 2-3 lines on what changed this chat
   - The next 1-3 steps, each with the chat it belongs in (e.g. "Brand & discovery", "Google Business Profile", "Site build", "SEO", "Monthly — [month]")
   - Any client-facing message that's due, flagged so he can run `/client-update`
   - Which **Client journey** steps on the project page in CWS OS Operations this session finished, so Tulio can check them off (don't check them yourself)

## Rules
- Never invent facts or decisions. If something is unclear, list it under Open questions.
- Don't copy whole conversations into the doc — summaries only.
- Don't put sensitive data (card numbers, passwords, account numbers) in the status doc.
- If a Project `status.md` was migrated, leave it but add a first line: `Moved to Drive: <link> on <date>`.
- Keep client-facing wording simple; many CWS clients are busy owners and some speak English as a second language.