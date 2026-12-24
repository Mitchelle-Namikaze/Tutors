-- NAMIKAZE TUTORS v1.4 — COMPLETE SUPABASE SETUP
-- Safe to rerun against the existing v1.3 schema: tables use IF NOT EXISTS,
-- policies are recreated by name, and profile columns/storage bucket are idempotent.
-- This includes the tutor profile link for namikazemitchelle@gmail.com.
-- Run in Supabase SQL Editor after that email exists under Authentication > Users.

-- Namikaze Tutors: Supabase schema
-- Run this once in Supabase SQL Editor to create the application tables and policies.
-- Authentication users are created in Supabase Dashboard > Authentication > Users.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text not null unique,
  full_name text not null,
  role text not null check (role in ('tutor', 'student')),
  course_slug text null check (course_slug in ('web-development-1', 'computer-skills')),
  created_at timestamptz not null default now(),
  constraint profile_course_matches_role check (
    (role = 'tutor' and course_slug is null) or
    (role = 'student' and course_slug is not null)
  )
);

create table if not exists public.lesson_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  lesson_id text not null,
  course_slug text not null check (course_slug in ('web-development-1', 'computer-skills')),
  completed_at timestamptz not null default now(),
  unique (user_id, lesson_id)
);

create table if not exists public.submissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  lesson_id text not null,
  course_slug text not null check (course_slug in ('web-development-1', 'computer-skills')),
  answer text not null check (char_length(answer) <= 8000),
  submitted_at timestamptz not null default now(),
  grade integer null check (grade between 0 and 100),
  feedback text null check (char_length(feedback) <= 2000),
  reviewed_at timestamptz null
);

create table if not exists public.attendance (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  session_date date not null,
  status text not null check (status in ('present', 'late', 'absent')),
  created_by uuid not null references public.profiles(id),
  note text null,
  created_at timestamptz not null default now(),
  unique (student_id, session_date)
);

create table if not exists public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  lesson_id text not null,
  course_slug text not null check (course_slug in ('web-development-1', 'computer-skills')),
  score integer not null check (score >= 0),
  total integer not null check (total > 0 and score <= total),
  attempted_at timestamptz not null default now()
);

create index if not exists lesson_progress_user_idx on public.lesson_progress(user_id);
create index if not exists submissions_user_idx on public.submissions(user_id, submitted_at desc);
create index if not exists attendance_date_idx on public.attendance(session_date desc);
create index if not exists quiz_attempts_user_idx on public.quiz_attempts(user_id, attempted_at desc);

-- A protected helper lets database policies check the tutor role without exposing profile data.
create or replace function public.is_namikaze_tutor()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'tutor'
  );
$$;

alter table public.profiles enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.submissions enable row level security;
alter table public.attendance enable row level security;
alter table public.quiz_attempts enable row level security;

-- Profiles: a learner can see their own profile; the tutor can see all profiles.
drop policy if exists "profiles_read_self_or_tutor" on public.profiles;
create policy "profiles_read_self_or_tutor" on public.profiles
for select to authenticated
using (id = auth.uid() or public.is_namikaze_tutor());

-- Progress: students can see and update only their own course progress; tutor can review all.
drop policy if exists "progress_read_self_or_tutor" on public.lesson_progress;
create policy "progress_read_self_or_tutor" on public.lesson_progress
for select to authenticated
using (user_id = auth.uid() or public.is_namikaze_tutor());

drop policy if exists "progress_insert_own_course" on public.lesson_progress;
create policy "progress_insert_own_course" on public.lesson_progress
for insert to authenticated
with check (
  user_id = auth.uid()
  and exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'student' and p.course_slug = lesson_progress.course_slug)
);

drop policy if exists "progress_update_own_course_or_tutor" on public.lesson_progress;
create policy "progress_update_own_course_or_tutor" on public.lesson_progress
for update to authenticated
using (user_id = auth.uid() or public.is_namikaze_tutor())
with check (user_id = auth.uid() or public.is_namikaze_tutor());

-- Submissions: students submit and read their own work; the tutor can review all submissions.
drop policy if exists "submissions_read_self_or_tutor" on public.submissions;
create policy "submissions_read_self_or_tutor" on public.submissions
for select to authenticated
using (user_id = auth.uid() or public.is_namikaze_tutor());

drop policy if exists "submissions_insert_own_course" on public.submissions;
create policy "submissions_insert_own_course" on public.submissions
for insert to authenticated
with check (
  user_id = auth.uid()
  and exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'student' and p.course_slug = submissions.course_slug)
);

drop policy if exists "submissions_tutor_update" on public.submissions;
create policy "submissions_tutor_update" on public.submissions
for update to authenticated
using (public.is_namikaze_tutor())
with check (public.is_namikaze_tutor());

-- Attendance: students see only their records; only the tutor can record attendance.
drop policy if exists "attendance_read_self_or_tutor" on public.attendance;
create policy "attendance_read_self_or_tutor" on public.attendance
for select to authenticated
using (student_id = auth.uid() or public.is_namikaze_tutor());

drop policy if exists "attendance_tutor_insert" on public.attendance;
create policy "attendance_tutor_insert" on public.attendance
for insert to authenticated
with check (public.is_namikaze_tutor() and created_by = auth.uid());

drop policy if exists "attendance_tutor_update" on public.attendance;
create policy "attendance_tutor_update" on public.attendance
for update to authenticated
using (public.is_namikaze_tutor())
with check (public.is_namikaze_tutor() and created_by = auth.uid());

-- Quiz attempts: students add and view their own attempts; tutors can view all.
drop policy if exists "quiz_read_self_or_tutor" on public.quiz_attempts;
create policy "quiz_read_self_or_tutor" on public.quiz_attempts
for select to authenticated
using (user_id = auth.uid() or public.is_namikaze_tutor());

drop policy if exists "quiz_insert_own_course" on public.quiz_attempts;
create policy "quiz_insert_own_course" on public.quiz_attempts
for insert to authenticated
with check (
  user_id = auth.uid()
  and exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'student' and p.course_slug = quiz_attempts.course_slug)
);

grant usage on schema public to authenticated;
grant select on public.profiles to authenticated;
grant select, insert, update on public.lesson_progress to authenticated;
grant select, insert, update on public.submissions to authenticated;
grant select, insert, update on public.attendance to authenticated;
grant select, insert on public.quiz_attempts to authenticated;

-- Account profiles are deliberately not hard-coded to synthetic email aliases here.
-- Create each Auth user in Supabase Authentication, then link it to its approved
-- tutor/student role with the account-specific SQL in setup-v1.4.sql.


-- Account management add-on (also provided separately in account-management.sql).
-- This block makes a fresh schema install include profile editing and private avatars.
alter table public.profiles
  add column if not exists avatar_path text,
  add column if not exists updated_at timestamptz not null default now();

create or replace function public.set_profile_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
before update on public.profiles
for each row execute function public.set_profile_updated_at();

drop policy if exists "profiles_update_self" on public.profiles;
create policy "profiles_update_self" on public.profiles
for update to authenticated
using (id = auth.uid())
with check (id = auth.uid());

grant update (full_name, avatar_path, updated_at) on public.profiles to authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('profile-avatars', 'profile-avatars', false, 2097152, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update set public = false, file_size_limit = 2097152,
  allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp'];

drop policy if exists "avatar_read_self_or_tutor" on storage.objects;
create policy "avatar_read_self_or_tutor" on storage.objects
for select to authenticated
using (bucket_id = 'profile-avatars' and ((storage.foldername(name))[1] = auth.uid()::text or public.is_namikaze_tutor()));

drop policy if exists "avatar_upload_own_folder" on storage.objects;
create policy "avatar_upload_own_folder" on storage.objects
for insert to authenticated
with check (bucket_id = 'profile-avatars' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "avatar_update_own_folder" on storage.objects;
create policy "avatar_update_own_folder" on storage.objects
for update to authenticated
using (bucket_id = 'profile-avatars' and (storage.foldername(name))[1] = auth.uid()::text)
with check (bucket_id = 'profile-avatars' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "avatar_delete_own_folder" on storage.objects;
create policy "avatar_delete_own_folder" on storage.objects
for delete to authenticated
using (bucket_id = 'profile-avatars' and (storage.foldername(name))[1] = auth.uid()::text);


-- ===============================================
-- V1.4: LINK EXISTING TUTOR AUTH ACCOUNT
-- ===============================================
-- Namikaze Tutors v1.4 account linking
-- Run AFTER the Auth user has been created in Supabase Authentication > Users.
-- This links the real tutor email to the tutor profile. It does not create or change passwords.

begin;

do $$
declare
  tutor_user_id uuid;
begin
  select id into tutor_user_id
  from auth.users
  where lower(email) = lower('namikazemitchelle@gmail.com')
  limit 1;

  if tutor_user_id is null then
    raise exception 'Could not find namikazemitchelle@gmail.com in Authentication > Users. Create that Auth user first, then run this script again.';
  end if;

  if exists (
    select 1 from public.profiles
    where username = 'namikazemitchelle' and id <> tutor_user_id
  ) then
    raise exception 'The username namikazemitchelle is already assigned to a different profile. Resolve that duplicate before continuing.';
  end if;

  insert into public.profiles (id, username, full_name, role, course_slug)
  values (tutor_user_id, 'namikazemitchelle', 'Mitchelle Namikaze', 'tutor', null)
  on conflict (id) do update
    set username = excluded.username,
        full_name = excluded.full_name,
        role = excluded.role,
        course_slug = null;
end $$;

commit;

-- Verify the tutor account was linked. Expect one row.
select
  p.id,
  p.username,
  p.full_name,
  p.role,
  p.course_slug,
  u.email as auth_email
from public.profiles p
join auth.users u on u.id = p.id
where lower(u.email) = lower('namikazemitchelle@gmail.com');

-- STUDENT ACCOUNT LINKING TEMPLATE
-- First create each student under Authentication > Users and use their real email.
-- Then copy the matching INSERT below into a NEW query, replacing the email and name.
-- SSS1 / Web Development 1:
-- insert into public.profiles (id, username, full_name, role, course_slug)
-- select id, 'sss1student', 'SSS1 Student', 'student', 'web-development-1'
-- from auth.users where lower(email) = lower('REPLACE_WITH_SSS1_AUTH_EMAIL')
-- on conflict (id) do update set username = excluded.username,
--   full_name = excluded.full_name, role = excluded.role, course_slug = excluded.course_slug;
--
-- JSS1 / Computer Skills:
-- insert into public.profiles (id, username, full_name, role, course_slug)
-- select id, 'jss1student', 'JSS1 Student', 'student', 'computer-skills'
-- from auth.users where lower(email) = lower('REPLACE_WITH_JSS1_AUTH_EMAIL')
-- on conflict (id) do update set username = excluded.username,
--   full_name = excluded.full_name, role = excluded.role, course_slug = excluded.course_slug;
