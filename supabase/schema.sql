-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Users Table (extends Supabase Auth)
create table public.users (
  id uuid references auth.users not null primary key,
  email text unique not null,
  name text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Templates Table
create table public.templates (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  preview_url text not null,
  category text, -- e.g., 'Abstract', 'Geometric'
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Designs Table (User Customizations)
create table public.designs (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id),
  name text not null,
  base_color text not null, -- Hex code
  texture_url text, -- URL to uploaded or AI-generated image
  template_id uuid references public.templates(id),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Products Table (Base Bottles)
create table public.products (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  description text,
  price numeric(10,2) not null,
  material text, -- 'Stainless Steel', 'Plastic'
  capacity_ml integer,
  image_url text, -- Product thumbnail
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Orders Table
create table public.orders (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id),
  stripe_session_id text,
  amount_total numeric(10,2),
  status text default 'pending', -- 'pending', 'paid', 'shipped'
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Order Items Table
create table public.order_items (
  id uuid default uuid_generate_v4() primary key,
  order_id uuid references public.orders(id),
  product_id uuid references public.products(id),
  design_id uuid references public.designs(id),
  quantity integer default 1,
  price_at_purchase numeric(10,2) not null
);

-- RLS Policies (Row Level Security)
alter table public.users enable row level security;
alter table public.designs enable row level security;
alter table public.orders enable row level security;

-- Users can read their own data
create policy "Users can view own data" on public.users
  for select using (auth.uid() = id);

-- Public can view templates and products
alter table public.templates enable row level security;
create policy "Public templates are viewable" on public.templates
  for select using (true);

alter table public.products enable row level security;
create policy "Public products are viewable" on public.products
  for select using (true);

-- Users can CRUD their own designs
create policy "Users can view own designs" on public.designs
  for select using (auth.uid() = user_id);
create policy "Users can insert own designs" on public.designs
  for insert with check (auth.uid() = user_id);
create policy "Users can update own designs" on public.designs
  for update using (auth.uid() = user_id);

-- Users can view their own orders
create policy "Users can view own orders" on public.orders
  for select using (auth.uid() = user_id);
