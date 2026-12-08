-- New Born Again Ministry Trust: initial Supabase schema
-- Run in Supabase SQL Editor. Then create an Auth user for the trust administrator
-- and add that user's UUID to public.admin_users. Disable public sign-ups.
create extension if not exists pgcrypto;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.donations (
  id uuid primary key default gen_random_uuid(),
  donor_name text not null,
  donor_email text,
  amount_inr numeric(12,2) not null check (amount_inr > 0),
  payment_status text not null default 'pending'
    check (payment_status in ('pending','verified','rejected')),
  payment_method text,
  reference text,
  created_at timestamptz not null default now()
);

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  event_date date,
  venue text,
  description text,
  image_url text,
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;
alter table public.donations enable row level security;
alter table public.events enable row level security;

-- Only listed administrators can read/manage donor records and events.
create policy "admins read own admin row" on public.admin_users
for select to authenticated using (user_id = auth.uid());

create policy "admins manage donations" on public.donations
for all to authenticated
using (exists (select 1 from public.admin_users a where a.user_id = auth.uid()))
with check (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

create policy "admins manage events" on public.events
for all to authenticated
using (exists (select 1 from public.admin_users a where a.user_id = auth.uid()))
with check (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

-- Public can view only published events. Do not expose donation records publicly.
create policy "public view published events" on public.events
for select to anon, authenticated using (is_published = true);
