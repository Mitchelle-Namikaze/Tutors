-- NAMIKAZE TUTORS v3: database upgrade
-- Run once in Supabase > SQL Editor, after the v1.4 setup you already have. It is safe to run again.
-- It includes everything from upgrade-v2.sql, so it does not matter whether you ran that one.
-- It keeps every account, lesson, score, submission and attendance record.

begin;

-- 1. SECURITY: stop a signed-in student from changing their own role, course or username.
-- In v1.4 the policy let users update their own profile row, and the default Supabase table
-- grant covered every column, so a student could have made themselves a tutor.
revoke insert, update, delete, truncate on public.profiles from anon, authenticated;
grant update (full_name, avatar_path) on public.profiles to authenticated;

-- Second lock, in case the grants are ever changed: only the SQL Editor or a service key may change these.
create or replace function public.protect_profile_fields()
returns trigger language plpgsql set search_path = public as $$
begin
  if coalesce(auth.role(), '') in ('anon', 'authenticated')
     and (new.id, new.role, new.username) is distinct from (old.id, old.role, old.username)
     or coalesce(auth.role(), '') in ('anon', 'authenticated')
     and new.course_slug is distinct from old.course_slug then
    raise exception 'Only the administrator can change role, course or username.';
  end if;
  return new;
end; $$;
drop trigger if exists profiles_protect_fields on public.profiles;
create trigger profiles_protect_fields before update on public.profiles
for each row execute function public.protect_profile_fields();

-- 2. SECURITY: students could send work with a mark and feedback already filled in.
drop policy if exists "submissions_insert_own_course" on public.submissions;
create policy "submissions_insert_own_course" on public.submissions
for insert to authenticated
with check (
  user_id = auth.uid() and grade is null and feedback is null and reviewed_at is null
  and exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'student' and p.course_slug = submissions.course_slug)
);
-- The tutor marks work, but never rewrites what the student wrote.
revoke update, delete, truncate on public.submissions from anon, authenticated;
grant update (grade, feedback, reviewed_at) on public.submissions to authenticated;

-- 3. Visitors who are not signed in need no access to these tables.
revoke all on public.profiles, public.lesson_progress, public.submissions, public.attendance, public.quiz_attempts from anon;
revoke delete, truncate on public.lesson_progress, public.attendance from authenticated;
revoke update, delete, truncate on public.quiz_attempts from authenticated;

-- 4. NEW: practice goals, typing results, review questions and saved code, so they follow
-- the student from phone to laptop and the tutor can see them.
create table if not exists public.learner_state (
  user_id uuid not null references public.profiles(id) on delete cascade,
  key text not null check (key in ('labs', 'typing', 'review', 'days', 'code', 'office')),
  value jsonb not null check (pg_column_size(value) < 1000000),
  updated_at timestamptz not null default now(),
  primary key (user_id, key)
);
alter table public.learner_state enable row level security;
revoke all on public.learner_state from anon, authenticated;
grant select, insert, update on public.learner_state to authenticated;

drop policy if exists "state_read_self_or_tutor" on public.learner_state;
create policy "state_read_self_or_tutor" on public.learner_state for select to authenticated
using (user_id = auth.uid() or public.is_namikaze_tutor());
drop policy if exists "state_insert_self" on public.learner_state;
create policy "state_insert_self" on public.learner_state for insert to authenticated with check (user_id = auth.uid());
drop policy if exists "state_update_self" on public.learner_state;
create policy "state_update_self" on public.learner_state for update to authenticated
using (user_id = auth.uid()) with check (user_id = auth.uid());

-- 5. NEW IN v3: challenge results are saved next to the other practice results.
alter table public.learner_state drop constraint if exists learner_state_key_check;
alter table public.learner_state add constraint learner_state_key_check
  check (key in ('labs', 'typing', 'review', 'days', 'code', 'office', 'arena'));

-- 6. NEW IN v3: messages between one student and the tutor.
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  sender_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 4000),
  context jsonb check (context is null or pg_column_size(context) < 60000),
  created_at timestamptz not null default now(),
  read_at timestamptz
);
create index if not exists messages_student_idx on public.messages (student_id, created_at desc);
alter table public.messages enable row level security;
revoke all on public.messages from anon, authenticated;
grant select, insert on public.messages to authenticated;
grant update (read_at) on public.messages to authenticated;
drop policy if exists "messages_read" on public.messages;
create policy "messages_read" on public.messages for select to authenticated
using (student_id = auth.uid() or public.is_namikaze_tutor());
drop policy if exists "messages_send" on public.messages;
create policy "messages_send" on public.messages for insert to authenticated
with check (sender_id = auth.uid() and read_at is null and (student_id = auth.uid() or public.is_namikaze_tutor()));
drop policy if exists "messages_mark_read" on public.messages;
create policy "messages_mark_read" on public.messages for update to authenticated
using (sender_id <> auth.uid() and (student_id = auth.uid() or public.is_namikaze_tutor()))
with check (sender_id <> auth.uid() and (student_id = auth.uid() or public.is_namikaze_tutor()));

-- 7. NEW IN v3: homework. The tutor sets it. The student can only tick it.
create table if not exists public.homework (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  kind text not null check (kind in ('lesson', 'practice', 'quiz', 'challenge', 'typing', 'other')),
  ref text,
  note text check (note is null or char_length(note) <= 500),
  due date not null,
  created_at timestamptz not null default now(),
  done_at timestamptz
);
create index if not exists homework_student_idx on public.homework (student_id, due);
alter table public.homework enable row level security;
revoke all on public.homework from anon, authenticated;
grant select, insert, delete on public.homework to authenticated;
grant update (done_at) on public.homework to authenticated;
drop policy if exists "homework_read" on public.homework;
create policy "homework_read" on public.homework for select to authenticated
using (student_id = auth.uid() or public.is_namikaze_tutor());
drop policy if exists "homework_set" on public.homework;
create policy "homework_set" on public.homework for insert to authenticated with check (public.is_namikaze_tutor());
drop policy if exists "homework_remove" on public.homework;
create policy "homework_remove" on public.homework for delete to authenticated using (public.is_namikaze_tutor());
drop policy if exists "homework_tick" on public.homework;
create policy "homework_tick" on public.homework for update to authenticated
using (student_id = auth.uid()) with check (student_id = auth.uid());

-- 8. NEW IN v3: private lesson notes. Only the tutor can open them.
create table if not exists public.session_notes (
  student_id uuid not null references public.profiles(id) on delete cascade,
  session_date date not null,
  covered text not null default '' check (char_length(covered) <= 2000),
  next_time text not null default '' check (char_length(next_time) <= 2000),
  primary key (student_id, session_date)
);
alter table public.session_notes enable row level security;
revoke all on public.session_notes from anon, authenticated;
grant select, insert, update, delete on public.session_notes to authenticated;
drop policy if exists "notes_tutor_only" on public.session_notes;
create policy "notes_tutor_only" on public.session_notes for all to authenticated
using (public.is_namikaze_tutor()) with check (public.is_namikaze_tutor());

commit;

-- CHECK: this must list only your own tutor account. If it shows a student,
-- correct the role here with: update public.profiles set role = 'student', course_slug = '...' where username = '...';
select p.full_name, p.username, p.role, u.email from public.profiles p join auth.users u on u.id = p.id where p.role = 'tutor';

-- ADD A STUDENT
-- First create the user under Authentication > Users. Then copy one block into a new query,
-- replace the email, username and name, and run it.
--
-- SSS1, Web Design 1:
-- insert into public.profiles (id, username, full_name, role, course_slug)
-- select id, 'USERNAME', 'FULL NAME', 'student', 'web-development-1' from auth.users where lower(email) = lower('STUDENT_EMAIL');
--
-- JSS1, Computer Skills:
-- insert into public.profiles (id, username, full_name, role, course_slug)
-- select id, 'USERNAME', 'FULL NAME', 'student', 'computer-skills' from auth.users where lower(email) = lower('STUDENT_EMAIL');
