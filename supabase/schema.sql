-- Run in Supabase SQL Editor. Review policies before production launch.
create type public.project_status as enum ('inquiry','quoted','in_progress','review','completed','cancelled');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text not null default 'client' check (role in ('admin','client')),
  created_at timestamptz not null default now()
);

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  description text,
  status public.project_status not null default 'inquiry',
  budget numeric(12,2),
  currency text not null default 'USD',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  completed_at timestamptz
);

create table public.project_updates (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  author_id uuid not null references public.profiles(id),
  title text not null,
  body text not null,
  created_at timestamptz not null default now()
);

create table public.project_files (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  uploaded_by uuid not null references public.profiles(id),
  file_name text not null,
  storage_path text not null,
  created_at timestamptz not null default now()
);

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  amount numeric(12,2) not null check (amount >= 0),
  currency text not null default 'USD',
  status text not null default 'pending' check (status in ('pending','paid','refunded','failed')),
  reference text,
  paid_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.certificates (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null unique references public.projects(id) on delete cascade,
  certificate_code text not null unique,
  issued_at timestamptz not null default now(),
  issued_by uuid not null references public.profiles(id)
);

create table public.site_metrics (
  id int primary key default 1 check (id = 1),
  total_projects int not null default 0,
  happy_clients int not null default 0,
  satisfaction_rate numeric(5,2) not null default 0,
  verified_at timestamptz,
  updated_at timestamptz not null default now()
);
insert into public.site_metrics(id) values (1) on conflict do nothing;

alter table public.profiles enable row level security;
alter table public.projects enable row level security;
alter table public.project_updates enable row level security;
alter table public.project_files enable row level security;
alter table public.payments enable row level security;
alter table public.certificates enable row level security;
alter table public.site_metrics enable row level security;

-- Helper: admin status is read from the protected profile row.
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public
as $$ select exists(select 1 from public.profiles where id = auth.uid() and role = 'admin') $$;

create policy "profiles read own or admin" on public.profiles for select using (id = auth.uid() or public.is_admin());
create policy "profiles update own name" on public.profiles for update using (id = auth.uid()) with check (id = auth.uid() and role = 'client');
create policy "clients read own projects" on public.projects for select using (client_id = auth.uid() or public.is_admin());
create policy "clients create own inquiries" on public.projects for insert with check (client_id = auth.uid());
create policy "admins manage projects" on public.projects for all using (public.is_admin()) with check (public.is_admin());
create policy "project updates visible to project client" on public.project_updates for select using (
  public.is_admin() or exists(select 1 from public.projects p where p.id = project_id and p.client_id = auth.uid())
);
create policy "admins create updates" on public.project_updates for insert with check (public.is_admin() and author_id = auth.uid());
create policy "project files visible to project client" on public.project_files for select using (
  public.is_admin() or exists(select 1 from public.projects p where p.id = project_id and p.client_id = auth.uid())
);
create policy "admins register files" on public.project_files for insert with check (public.is_admin() and uploaded_by = auth.uid());
create policy "payments visible to project client" on public.payments for select using (
  public.is_admin() or exists(select 1 from public.projects p where p.id = project_id and p.client_id = auth.uid())
);
create policy "admins manage payments" on public.payments for all using (public.is_admin()) with check (public.is_admin());
create policy "certificates visible to project client" on public.certificates for select using (
  public.is_admin() or exists(select 1 from public.projects p where p.id = project_id and p.client_id = auth.uid())
);
create policy "admins issue certificates" on public.certificates for insert with check (public.is_admin() and issued_by = auth.uid());
create policy "public read site metrics" on public.site_metrics for select using (true);
create policy "admins update site metrics" on public.site_metrics for update using (public.is_admin()) with check (public.is_admin());

-- Create a private Storage bucket named "project-files" in Supabase.
-- Configure Storage object policies separately so clients can only access their own project folders.
-- Do not expose the service-role key in browser code.
