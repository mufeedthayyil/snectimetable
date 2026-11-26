-- SNEC Timetable: database setup for Supabase.
-- Paste this whole file into Supabase > SQL Editor > New query, then press Run.
-- It is safe to run once on a fresh project.

-- 1. Tables -----------------------------------------------------------------

-- One row per person who has an account. Created automatically at sign-up.
create table public.profiles (
  id         uuid primary key references auth.users (id) on delete cascade,
  email      text not null,
  full_name  text not null default '',
  role       text not null default 'user' check (role in ('super', 'user')),
  created_at timestamptz not null default now()
);

-- One row per college. "data" holds the whole timetable setup (periods, classes,
-- subjects, teachers, leaves, assignments, last timetable). "meta" holds the
-- small summary shown on the college list.
create table public.colleges (
  id         uuid primary key default gen_random_uuid(),
  name       text not null check (char_length(name) between 1 and 200),
  data       jsonb not null default '{}'::jsonb check (octet_length(data::text) < 5000000),
  meta       jsonb not null default '{}'::jsonb,
  created_by uuid references auth.users (id) on delete set null,
  updated_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Which college admins may open and edit which college.
create table public.college_members (
  college_id uuid not null references public.colleges (id) on delete cascade,
  user_id    uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (college_id, user_id)
);
create index college_members_user_idx on public.college_members (user_id);

-- 2. Helper checks used by the access rules ----------------------------------

create or replace function public.is_super()
returns boolean language sql stable security definer set search_path = ''
as $$ select exists (select 1 from public.profiles where id = auth.uid() and role = 'super') $$;

create or replace function public.is_member(cid uuid)
returns boolean language sql stable security definer set search_path = ''
as $$ select exists (select 1 from public.college_members where college_id = cid and user_id = auth.uid()) $$;

revoke all on function public.is_super() from public, anon;
revoke all on function public.is_member(uuid) from public, anon;
grant execute on function public.is_super() to authenticated;
grant execute on function public.is_member(uuid) to authenticated;

-- 3. Triggers ------------------------------------------------------------------

-- Make a profile row whenever someone signs up. Everyone starts as a plain
-- college admin with no colleges. Only the SNEC admin can change that.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, coalesce(new.email, ''), coalesce(new.raw_user_meta_data ->> 'full_name', ''));
  return new;
end $$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Stamp every college save. The app uses this stamp to notice when two people
-- saved the same college at once.
create or replace function public.touch_college()
returns trigger language plpgsql
as $$
begin
  new.updated_at := clock_timestamp();
  return new;
end $$;

create trigger colleges_touch
  before update on public.colleges
  for each row execute function public.touch_college();

-- 4. Access rules (row level security) ------------------------------------------

alter table public.profiles        enable row level security;
alter table public.colleges        enable row level security;
alter table public.college_members enable row level security;

-- profiles: you see yourself; the SNEC admin sees everyone and may change roles.
create policy profiles_select on public.profiles for select to authenticated
  using (id = auth.uid() or public.is_super());
create policy profiles_update on public.profiles for update to authenticated
  using (public.is_super()) with check (public.is_super());

-- colleges: the SNEC admin sees and manages all; a college admin sees and edits
-- only the colleges they were given.
create policy colleges_select on public.colleges for select to authenticated
  using (public.is_super() or public.is_member(id));
create policy colleges_insert on public.colleges for insert to authenticated
  with check (public.is_super());
create policy colleges_update on public.colleges for update to authenticated
  using (public.is_super() or public.is_member(id))
  with check (public.is_super() or public.is_member(id));
create policy colleges_delete on public.colleges for delete to authenticated
  using (public.is_super());

-- college_members: you see your own rows; only the SNEC admin hands out colleges.
create policy members_select on public.college_members for select to authenticated
  using (user_id = auth.uid() or public.is_super());
create policy members_insert on public.college_members for insert to authenticated
  with check (public.is_super());
create policy members_delete on public.college_members for delete to authenticated
  using (public.is_super());

-- 5. Permissions ------------------------------------------------------------------
-- Signed-out visitors get nothing. Signed-in people get only what the rules allow.

revoke all on public.profiles, public.colleges, public.college_members from anon, authenticated;
grant select on public.profiles to authenticated;
grant update (role, full_name) on public.profiles to authenticated;
grant select, insert, update, delete on public.colleges to authenticated;
grant select, insert, delete on public.college_members to authenticated;

-- 6. Live updates ------------------------------------------------------------------
-- Lets open pages hear when someone else saves a college.
do $$
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime') then
    alter publication supabase_realtime add table public.colleges;
  end if;
end $$;

-- 7. Make yourself the SNEC admin (run AFTER you create your account in the app) ------
-- Replace the email, uncomment, and run:
--
-- update public.profiles set role = 'super' where email = 'you@example.com';
