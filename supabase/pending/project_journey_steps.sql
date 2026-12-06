-- PENDING: not applied to production yet. Apply with the Supabase connector, then move
-- this file to supabase/migrations/<remote version>_project_journey_steps.sql (exact version).
-- Client journey checklist: one row per touched step of the fixed CWS delivery
-- process (definitions live in shared/client-journey.js). Untouched steps are
-- "open" by absence, so existing projects need no backfill.

create table public.project_journey_steps (
  id uuid primary key default extensions.uuid_generate_v4(),
  workspace_id uuid not null references public.workspaces(id),
  project_id uuid not null,
  step_key text not null check (step_key ~ '^[a-z][a-z0-9_]{1,59}$'),
  status text not null default 'open' check (status in ('open', 'done', 'not_applicable')),
  done_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (project_id, step_key),
  foreign key (project_id, workspace_id)
    references public.operations_projects(id, workspace_id)
    on delete cascade
);

create index project_journey_steps_workspace_project_idx
  on public.project_journey_steps (workspace_id, project_id);

create trigger project_journey_steps_updated_at
before update on public.project_journey_steps
for each row execute function public.update_updated_at();

alter table public.project_journey_steps enable row level security;

create policy "workspace_members_can_read_project_journey_steps"
  on public.project_journey_steps for select to authenticated
  using ((select private.is_workspace_member(workspace_id)));

revoke all on public.project_journey_steps from public, anon, authenticated, service_role;
grant select on public.project_journey_steps to authenticated;
grant select, insert, update, delete on public.project_journey_steps to service_role;
