-- CARTIOON-ANUON: shared library foundation
-- Run this file in the Supabase SQL Editor for a new project.
-- Do not put a service-role key in browser code.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'user' check (role in ('user', 'admin')),
  created_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, role)
  values (new.id, 'user')
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles
    where profiles.id = (select auth.uid())
      and profiles.role = 'admin'
  );
$$;

create table if not exists public.content_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  content_type text not null check (
    content_type in ('anime', 'cartoon', 'movie', 'series', 'game')
  ),
  description text not null default '',
  cover_url text not null default '',
  content_url text not null default '',
  is_weekly boolean not null default false,
  status text not null default 'draft' check (status in ('draft', 'published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.content_items enable row level security;

drop policy if exists "Users can read their own profile" on public.profiles;
create policy "Users can read their own profile"
  on public.profiles for select
  to authenticated
  using (id = (select auth.uid()) or (select public.is_admin()));

drop policy if exists "Public can read published content" on public.content_items;
create policy "Public can read published content"
  on public.content_items for select
  to anon, authenticated
  using (status = 'published' or (select public.is_admin()));

drop policy if exists "Admins can insert content" on public.content_items;
create policy "Admins can insert content"
  on public.content_items for insert
  to authenticated
  with check ((select public.is_admin()));

drop policy if exists "Admins can update content" on public.content_items;
create policy "Admins can update content"
  on public.content_items for update
  to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

drop policy if exists "Admins can delete content" on public.content_items;
create policy "Admins can delete content"
  on public.content_items for delete
  to authenticated
  using ((select public.is_admin()));

-- After creating your own account in Supabase Auth, promote that account
-- from the SQL Editor using its exact UUID:
-- update public.profiles set role = 'admin' where id = 'YOUR-AUTH-USER-UUID';
