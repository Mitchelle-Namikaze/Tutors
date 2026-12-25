# Namikaze Tutors 3.0

**Learn. Practise. Create.** A learning app by WindWave Interactive for two courses: Web Design 1 (SSS1) and Computer Skills (JSS1).

## Move to 3.0 (from 1.5 or 2.0)

Accounts, progress, submissions and attendance are kept. Your Supabase address and key are already in `js/config.js`.

1. **Database.** In Supabase, open SQL Editor, paste all of `supabase/upgrade-v3.sql` and run it. It contains the 2.0 upgrade too, so run only this one. The result must list only your own tutor account.
2. **Site.** In the GitHub repository, delete the old files, then upload the contents of this folder, with `index.html` at the top level.
3. Open the site and refresh it twice. The first visit replaces the old copy saved on the device.

The site works before step 1, but messages, homework, lesson notes and saving challenges to the account need it.

### The security hole in 1.5

With the usual Supabase table permissions, a signed-in student could change their own role to tutor and read everyone's records. A student could also send in work that already had a mark. `upgrade-v3.sql` closes both.

## Start with a new Supabase project

Create your tutor user under Authentication > Users, run `supabase/complete-v1.4.sql`, then `supabase/upgrade-v3.sql`. Keep public sign-up turned off.

## Add a student

Create the user under Authentication > Users, then use the student template at the end of `upgrade-v3.sql`.

## Try it with sample data

In `js/config.js`, empty `SUPABASE_URL` and `SUPABASE_ANON_KEY` and set `DEMO_MODE: true`. Nothing leaves the browser.

## Run it on your computer

Copy the folder into `C:\xampp\htdocs\`, start Apache and open `http://localhost/namikaze-tutors/`. Opening `index.html` by double-clicking does not work.

## How finishing a lesson works

A student finishes a lesson by scoring 7 out of 10 in its quiz, with as many tries as needed. To change this, edit `PASS` in `js/data.js`.
Points: 25 for a lesson, 5 for each practice goal, 2 for each correct answer in the best quiz try, 10 for each challenge goal, 1 for each correct answer in the best week test.
Missed questions return in Review after 1, 3 and 7 days.

## Change the content

| What | File |
| --- | --- |
| Lesson notes, activities, tutor tips | `js/content/lessons.js` |
| Quiz questions | `js/content/quizzes.js` |
| Coding tasks | `js/content/web-labs.js` |
| Word, Excel, PowerPoint and desktop tasks | `js/content/office-labs.js` |
| Challenges | `js/content/challenges.js` |
| Typing course, race sentences | `js/content/typing-course.js` |
| Starter projects, code reference | `js/content/studio.js` |
| Colours | top of `css/app.css` |

Keep the lesson ids (`web-01`, `pc-01`), because saved progress uses them. Add new quiz questions at the end of a list, so that Review keeps pointing at the right ones.
After every change, raise `VERSION` in `sw.js` so that students get the new files.

## Without internet

After the first visit the whole app opens offline. Work done offline is kept on the device and sent when the connection returns. Signing in for the first time needs internet.

## Good to know

- Messages arrive while the app is open, within about 25 seconds. The app does not send phone notifications.
- Lesson notes on the plan page are private. The database does not give them to students.
- Use Students > Backup now and then to keep a copy of all records.
- The practice Sheet, Document and Slides teach the main skills. They do not open or save real Office files.
- The practice code editor runs student code in a sealed frame that cannot reach the account.
- Only the publishable key belongs in `js/config.js`. Never put an `sb_secret_` or `service_role` key in this folder.
- The app is plain HTML, CSS and JavaScript with no build step. `vendor/supabase.js` is the official Supabase client, version 2.121.0 (MIT licence). The fonts are Gabarito, Atkinson Hyperlegible Next and JetBrains Mono (SIL Open Font License).
