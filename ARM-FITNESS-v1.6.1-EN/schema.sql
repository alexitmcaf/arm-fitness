create table public.arm_backups (
 id uuid primary key default gen_random_uuid(),
 owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
 created_at timestamptz not null default now(),
 payload jsonb not null check(jsonb_typeof(payload)='object')
);
alter table public.arm_backups enable row level security;
revoke all on public.arm_backups from public, anon, authenticated;
grant select,delete on public.arm_backups to authenticated;
grant insert(payload) on public.arm_backups to authenticated;
create policy own_read on public.arm_backups for select to authenticated using(owner_id=auth.uid());
create policy own_write on public.arm_backups for insert to authenticated with check(owner_id=auth.uid());
create policy own_delete on public.arm_backups for delete to authenticated using(owner_id=auth.uid());
