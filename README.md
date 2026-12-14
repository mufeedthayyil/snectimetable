# SNEC Timetable: Vercel + Supabase

Timetable generator for the colleges under SNEC. Staff sign in. The central admin manages every college and gives each college admin access to their own college. Data lives in Supabase (Postgres). The site is static and deploys on Vercel.

## 1. Supabase (about 5 minutes)

1. Create a project at supabase.com.
2. **SQL Editor** > New query > paste all of `supabase/schema.sql` > Run.
3. **Project Settings > API**: copy the **Project URL** and the **anon / publishable** key. Never use the `service_role` / secret key. The build refuses it.
4. **Authentication > URL Configuration**: set *Site URL* to your Vercel address (add your custom domain too, under Redirect URLs). Password reset and confirmation links use it.
5. **Authentication > Providers > Email**: leave "Confirm email" on for real use. For a first test you can switch it off.

## 2. Deploy on Vercel

1. Put this folder in a GitHub repository and import it at vercel.com/new.
2. Framework preset: **Other**. Vercel reads `vercel.json` (build `node build.js`, output `public`).
3. Add environment variables: `SUPABASE_URL`, `SUPABASE_ANON_KEY`, and optionally `ALLOW_SIGNUP` (`true`/`false`).
4. Deploy. If a variable is missing the build stops and says which.

## 3. First admin

1. Open the site, **Create account** with your email, confirm it if asked.
2. In Supabase SQL Editor run (your email):
   `update public.profiles set role = 'super' where email = 'you@example.com';`
3. Sign in again. You will see **Users** in the top bar and can add colleges.
4. Each college admin creates an account on the sign-in page. In **Users**, open the college list next to their name and add their college. They then see only that college.
5. When everyone has an account you can set `ALLOW_SIGNUP=false` and redeploy to close sign-up. (This hides the button. To block it fully, also turn off sign-ups in Supabase > Authentication > Sign In / Providers.)

## Rules and editing

- Saturday to Thursday, 8 periods a day, Friday off, 48 periods a week per class. Breaks: Breakfast, Lunch Break and Interval (each once). Teachers are called Usthad (one) and Staffs (many).
- A subject is not repeated on a day unless it has more than 6 periods a week. An usthad never has two back-to-back periods in the same class.
- Every usthad who teaches on a day gets a period after lunch. Leaves are respected.
- **Classes & subjects > Days & periods** limits a subject to chosen days or periods in one class (for example the whole of Thursday). Click a day name for the whole day, P1 to P8 for a period on every day.
- **View & print > Edit timetable** lets you change any period by hand (subject and teacher), swap two periods of a class, and see clashes live. Edits save and go into every PDF.
- Two people editing one college: the second save is refused and a banner offers to load the newer version, so nobody overwrites silently.

## Security notes

- The anon key is public by design. Access is enforced by row-level security in `schema.sql`: college admins can read and write only colleges they belong to; only central admins can create or delete colleges and change roles.
- `vercel.json` sets a strict Content-Security-Policy. If you add a custom domain nothing changes. If you add another script host, add it to `script-src`.
- Supabase free projects pause after a week of no use. Open the dashboard to resume.

## Local build and tests

`cp .env.example .env`, fill it, then `node build.js` and serve `public/`. Tests (`tests/`): `rls_test.sql` (real Postgres), `ui.test.js`, `edit.test.js` and `pdf.test.js` (Playwright; they use stand-ins for Supabase and for the PDF library).
