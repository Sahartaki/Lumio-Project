-- Lumio — initial schema: profiles, services, availability, bookings, payments
-- Run this once in the Supabase SQL editor (or via `supabase db push`) after
-- creating the project.

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- profiles
-- ---------------------------------------------------------------------------
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  phone text,
  role text not null default 'user' check (role in ('user', 'admin')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "profiles_select_own" on public.profiles
  for select using (auth.uid() = id);

create policy "profiles_update_own" on public.profiles
  for update using (auth.uid() = id);

-- Auto-create a profile row whenever a new auth user signs up.
create function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, new.raw_user_meta_data ->> 'full_name');
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ---------------------------------------------------------------------------
-- services
-- ---------------------------------------------------------------------------
create table public.services (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title_fa text not null,
  title_en text not null,
  description_fa text not null,
  description_en text not null,
  price_irr integer not null,
  price_usd integer not null,
  duration_minutes integer not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.services enable row level security;

create policy "services_select_active" on public.services
  for select using (is_active = true);

insert into public.services
  (slug, title_fa, title_en, description_fa, description_en, price_irr, price_usd, duration_minutes)
values (
  'consulting',
  'مشاوره هوش مصنوعی',
  'AI Consulting',
  'یک جلسه یک‌ساعته و یک‌به‌یک برای اینکه دقیقاً بفهمید هوش مصنوعی برای شما یا کسب‌وکارتون چه کاربردی دارد.',
  'A focused one-hour 1:1 session to find out exactly how AI can help you or your business.',
  2500000,
  35,
  60
);

-- ---------------------------------------------------------------------------
-- availability_slots
-- ---------------------------------------------------------------------------
create table public.availability_slots (
  id uuid primary key default gen_random_uuid(),
  service_id uuid not null references public.services (id) on delete cascade,
  start_time timestamptz not null,
  end_time timestamptz not null,
  is_booked boolean not null default false,
  created_at timestamptz not null default now()
);

create index availability_slots_service_open_idx
  on public.availability_slots (service_id, start_time)
  where is_booked = false;

alter table public.availability_slots enable row level security;

create policy "slots_select_all" on public.availability_slots
  for select using (true);

create policy "slots_admin_write" on public.availability_slots
  for all using (
    exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
  );

-- ---------------------------------------------------------------------------
-- bookings
-- ---------------------------------------------------------------------------
create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  service_id uuid not null references public.services (id),
  slot_id uuid not null references public.availability_slots (id),
  status text not null default 'pending_payment'
    check (status in ('pending_payment', 'paid', 'confirmed', 'cancelled')),
  amount integer not null,
  currency text not null check (currency in ('IRR', 'USD')),
  created_at timestamptz not null default now()
);

create unique index bookings_slot_active_idx
  on public.bookings (slot_id)
  where status in ('pending_payment', 'paid', 'confirmed');

alter table public.bookings enable row level security;

create policy "bookings_select_own_or_admin" on public.bookings
  for select using (
    auth.uid() = user_id
    or exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
  );

create policy "bookings_insert_own" on public.bookings
  for insert with check (auth.uid() = user_id);

create policy "bookings_update_admin" on public.bookings
  for update using (
    exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
  );

-- ---------------------------------------------------------------------------
-- payments
-- ---------------------------------------------------------------------------
create table public.payments (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings (id) on delete cascade,
  provider text not null check (provider in ('zarinpal', 'stripe')),
  provider_ref text,
  status text not null default 'initiated'
    check (status in ('initiated', 'succeeded', 'failed')),
  raw_response jsonb,
  created_at timestamptz not null default now()
);

alter table public.payments enable row level security;

create policy "payments_select_own_or_admin" on public.payments
  for select using (
    exists (
      select 1 from public.bookings b
      where b.id = booking_id
        and (b.user_id = auth.uid()
          or exists (select 1 from public.profiles where id = auth.uid() and role = 'admin'))
    )
  );

-- Note: inserts/updates to `payments` and slot/booking status transitions during
-- checkout are performed server-side with the service-role key (see
-- src/lib/supabase/admin.ts), which bypasses RLS — this table has no insert/update
-- policy for regular users by design.
