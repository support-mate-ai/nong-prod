create table if not exists public.watchlist_submissions (
  id bigint generated always as identity primary key,
  role text not null
    check (role in ('salon-owner', 'salon-employee')),
  full_name text not null
    check (length(btrim(full_name)) > 0),
  email text
    check (
      email is null
      or (
        email = btrim(email)
        and email ~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
      )
    ),
  mobile_number text not null
    check (length(btrim(mobile_number)) > 0),
  city text not null
    check (length(btrim(city)) > 0),
  salon_name text,
  salon_website text,
  employee_role text,
  created_at timestamptz not null default now()
);

alter table public.watchlist_submissions enable row level security;

drop policy if exists "Allow anonymous waitlist submissions"
  on public.watchlist_submissions;

create policy "Allow anonymous waitlist submissions"
  on public.watchlist_submissions
  for insert
  to anon
  with check (true);

grant insert on table public.watchlist_submissions to anon;
