create table if not exists public.forms (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  description text,
  fields jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.forms enable row level security;

create policy "forms_select_own" on public.forms for select using (auth.uid() = user_id);
create policy "forms_insert_own" on public.forms for insert with check (auth.uid() = user_id);
create policy "forms_update_own" on public.forms for update using (auth.uid() = user_id);
create policy "forms_delete_own" on public.forms for delete using (auth.uid() = user_id);
