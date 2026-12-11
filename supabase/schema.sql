-- NutriMate AI - Supabase PostgreSQL Schema
-- Tables: profiles, food_items, meal_plans, meal_logs, recipes, progress_logs

create extension if not exists "uuid-ossp";

create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  age int,
  gender text check (gender in ('male', 'female')),
  weight_kg numeric,
  height_cm numeric,
  activity_level numeric default 1.55,
  goal text default 'weight_loss',
  diet_preference text default 'balanced',
  daily_calorie_target int default 1820,
  created_at timestamptz default now()
);

create table if not exists public.food_items (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  calories int not null,
  protein_g numeric default 0,
  carbs_g numeric default 0,
  fats_g numeric default 0,
  category text default 'general',
  created_at timestamptz default now()
);

create table if not exists public.recipes (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  slot text check (slot in ('Breakfast', 'Lunch', 'Snack', 'Dinner')),
  calories int not null,
  protein_g numeric default 0,
  carbs_g numeric default 0,
  fats_g numeric default 0,
  prep_minutes int default 15,
  ingredients text[] default '{}',
  diet_tags text[] default '{}'
);

create table if not exists public.meal_plans (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users on delete cascade not null,
  plan_date date not null,
  breakfast text,
  lunch text,
  snack text,
  dinner text,
  created_at timestamptz default now(),
  unique (user_id, plan_date)
);

create table if not exists public.meal_logs (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users on delete cascade not null,
  food_name text not null,
  calories int not null,
  protein_g numeric default 0,
  carbs_g numeric default 0,
  fats_g numeric default 0,
  logged_at timestamptz default now()
);

create table if not exists public.progress_logs (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users on delete cascade not null,
  weight_kg numeric not null,
  water_glasses int default 0,
  notes text,
  recorded_at date default current_date
);

alter table public.profiles enable row level security;
alter table public.meal_plans enable row level security;
alter table public.meal_logs enable row level security;
alter table public.progress_logs enable row level security;

create policy "Users manage own profile" on public.profiles for all using (auth.uid() = id);
create policy "Users manage own meal_plans" on public.meal_plans for all using (auth.uid() = user_id);
create policy "Users manage own meal_logs" on public.meal_logs for all using (auth.uid() = user_id);
create policy "Users manage own progress_logs" on public.progress_logs for all using (auth.uid() = user_id);
