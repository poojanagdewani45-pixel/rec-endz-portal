-- Rec-Endz Portal core schema
-- Run in Supabase SQL editor.

create extension if not exists pgcrypto;

-- Candidate lifecycle states.
do $$
begin
  if not exists (
    select 1
    from pg_type
    where typname = 'candidate_status'
  ) then
    create type candidate_status as enum (
      'Submitted',
      'Shortlisted',
      'Rejected',
      'Interview'
    );
  end if;
end
$$;

create table if not exists public.clients (
  id uuid primary key references auth.users (id) on delete cascade,
  company_name text not null,
  email text not null unique
);

create table if not exists public.roles (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.clients (id) on delete cascade,
  title text not null,
  description text
);

create table if not exists public.candidates (
  id uuid primary key default gen_random_uuid(),
  role_id uuid not null references public.roles (id) on delete cascade,
  name text not null,
  experience text,
  current_ctc text,
  expected_ctc text,
  notice_period text,
  ai_score integer,
  screening_notes text,
  status candidate_status not null default 'Submitted'
);

create index if not exists roles_client_id_idx on public.roles (client_id);
create index if not exists candidates_role_id_idx on public.candidates (role_id);
create index if not exists candidates_status_idx on public.candidates (status);
