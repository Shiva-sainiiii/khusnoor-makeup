create table gallery (id bigint generated always as identity primary key, url text not null, public_id text not null, caption text, created_at timestamptz default now());
create table leads (id bigint generated always as identity primary key, name text, service text, date text, location text, created_at timestamptz default now());
alter table gallery enable row level security;
alter table leads enable row level security;
grant usage on schema public to service_role;
grant select, insert, update, delete on public.gallery, public.leads to service_role;
alter table public.gallery add column if not exists kind text not null default 'gallery', add column if not exists url2 text, add column if not exists public_id2 text;

-- feedback
create table if not exists public.feedback (id bigint generated always as identity primary key, name text not null, service text, rating int not null check (rating between 1 and 5), message text not null, approved boolean not null default false, created_at timestamptz default now());
alter table public.feedback enable row level security;
grant select, insert, update, delete on public.feedback to service_role;
