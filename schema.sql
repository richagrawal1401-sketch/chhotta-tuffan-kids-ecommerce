-- Chhota Toofan initial database schema.
-- Run in Supabase SQL Editor. Review and test policies before production use.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  role text not null default 'customer' check (role in ('customer','admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  category text not null check (category in ('baby','kids','mama','essentials','toys','accessories')),
  subcategory text,
  price_paise integer not null check (price_paise > 0),
  image_url text,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.products add column if not exists subcategory text;

create table if not exists public.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  size text,
  color text,
  sku text unique,
  stock integer not null default 0 check (stock >= 0),
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  customer_name text not null,
  phone text not null,
  email text,
  address text not null,
  city text not null,
  pincode text not null,
  payment_method text not null check (payment_method in ('cod','online')),
  payment_status text not null default 'pending' check (payment_status in ('pending','paid','failed','refunded')),
  status text not null default 'placed' check (status in ('placed','confirmed','packed','shipped','delivered','cancelled')),
  subtotal_paise integer not null check (subtotal_paise >= 0),
  shipping_paise integer not null default 0 check (shipping_paise >= 0),
  cod_fee_paise integer not null default 0 check (cod_fee_paise in (0,5000)),
  total_paise integer not null check (total_paise >= 0),
  created_at timestamptz not null default now()
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  product_name text not null,
  variant_label text,
  quantity integer not null check (quantity > 0),
  unit_price_paise integer not null check (unit_price_paise >= 0)
);

create table if not exists public.payment_events (
  id uuid primary key default gen_random_uuid(),
  order_id uuid references public.orders(id) on delete set null,
  provider text not null,
  provider_event_id text unique,
  event_type text not null,
  payload jsonb,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public
as $$ select exists(select 1 from public.profiles where id = auth.uid() and role = 'admin') $$;

alter table public.profiles enable row level security;
alter table public.products enable row level security;
alter table public.product_variants enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.payment_events enable row level security;

create policy "profiles read own or admin" on public.profiles for select to authenticated
using (id = auth.uid() or public.is_admin());
create policy "profiles update own" on public.profiles for update to authenticated
using (id = auth.uid()) with check (id = auth.uid() and role = 'customer');

create policy "active products public read" on public.products for select to anon, authenticated
using (active = true or public.is_admin());
create policy "admin manages products" on public.products for all to authenticated
using (public.is_admin()) with check (public.is_admin());

create policy "variants public read" on public.product_variants for select to anon, authenticated
using (exists(select 1 from public.products p where p.id = product_id and p.active = true) or public.is_admin());
create policy "admin manages variants" on public.product_variants for all to authenticated
using (public.is_admin()) with check (public.is_admin());

create policy "customer reads own orders or admin" on public.orders for select to authenticated
using (user_id = auth.uid() or public.is_admin());
create policy "admin updates orders" on public.orders for update to authenticated
using (public.is_admin()) with check (public.is_admin());

create policy "customer reads own order items or admin" on public.order_items for select to authenticated
using (exists(select 1 from public.orders o where o.id = order_id and (o.user_id = auth.uid() or public.is_admin())));
create policy "admin manages order items" on public.order_items for all to authenticated
using (public.is_admin()) with check (public.is_admin());

create policy "admin reads payment events" on public.payment_events for select to authenticated
using (public.is_admin());

-- Create a profile automatically for every new auth user.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public
as $$ begin
  insert into public.profiles(id, full_name, role)
  values(new.id, coalesce(new.raw_user_meta_data->>'full_name',''), 'customer')
  on conflict (id) do nothing;
  return new;
end; $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_user();

-- IMPORTANT: Never grant admin from public signup or browser code.
-- Promote your own verified account manually in SQL Editor:
-- update public.profiles set role='admin' where id='YOUR_AUTH_USER_UUID';
