-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Moods Table
create table public.moods (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  name text not null,
  description text,
  color text default '#1A1A1A',
  icon text,
  tags text[] default '{}',
  ai_enabled boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Content Items Table
create type content_type as enum ('youtube', 'image', 'voice', 'link', 'note');
create type content_source as enum ('manual', 'deeplink', 'ai_suggested');

create table public.content_items (
  id uuid default uuid_generate_v4() primary key,
  mood_id uuid references public.moods(id) on delete cascade not null,
  user_id uuid references auth.users(id) on delete cascade not null,
  type content_type not null,
  payload jsonb not null,
  source content_source default 'manual' not null,
  added_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- AI Recommendations Table
create type recommendation_type as enum ('video', 'creator');

create table public.ai_recommendations (
  id uuid default uuid_generate_v4() primary key,
  mood_id uuid references public.moods(id) on delete cascade not null,
  type recommendation_type not null,
  external_id text not null,
  reason text not null,
  score float,
  dismissed boolean default false,
  added_to_mood boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS Policies
alter table public.moods enable row level security;
alter table public.content_items enable row level security;
alter table public.ai_recommendations enable row level security;

-- Policies for Moods
create policy "Users can view their own moods" 
  on public.moods for select 
  using (auth.uid() = user_id);

create policy "Users can insert their own moods" 
  on public.moods for insert 
  with check (auth.uid() = user_id);

create policy "Users can update their own moods" 
  on public.moods for update 
  using (auth.uid() = user_id);

create policy "Users can delete their own moods" 
  on public.moods for delete 
  using (auth.uid() = user_id);

-- Policies for Content Items
create policy "Users can view their own content items" 
  on public.content_items for select 
  using (auth.uid() = user_id);

create policy "Users can insert their own content items" 
  on public.content_items for insert 
  with check (auth.uid() = user_id);

create policy "Users can update their own content items" 
  on public.content_items for update 
  using (auth.uid() = user_id);

create policy "Users can delete their own content items" 
  on public.content_items for delete 
  using (auth.uid() = user_id);

-- Policies for AI Recommendations
create policy "Users can view their own recommendations" 
  on public.ai_recommendations for select 
  using (exists (
    select 1 from public.moods 
    where moods.id = ai_recommendations.mood_id 
    and moods.user_id = auth.uid()
  ));

create policy "Users can update their own recommendations" 
  on public.ai_recommendations for update 
  using (exists (
    select 1 from public.moods 
    where moods.id = ai_recommendations.mood_id 
    and moods.user_id = auth.uid()
  ));
