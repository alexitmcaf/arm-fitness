-- Run once in the ARM FITNESS project. Existing backups are untouched.
begin;
create table if not exists public.arm_sync (
 owner_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
 revision uuid not null,
 payload jsonb not null check (jsonb_typeof(payload)='object')
);
alter table public.arm_sync enable row level security;
revoke all on public.arm_sync from public, anon, authenticated;
grant select on public.arm_sync to authenticated;
grant insert(revision,payload), update(revision,payload) on public.arm_sync to authenticated;
drop policy if exists arm_owner on public.arm_sync;
create policy arm_owner on public.arm_sync for all to authenticated
 using ((select auth.uid())=owner_id) with check ((select auth.uid())=owner_id);
commit;
