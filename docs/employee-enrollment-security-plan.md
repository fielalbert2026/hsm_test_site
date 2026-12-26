# Employee Records Enrollment: Supabase Security Plan

**Status:** Planning only. No Supabase schema or data has been changed.
**Project:** `https://ndlvtkmfvmqfuwlexzaw.supabase.co`

## Confirmed scope

- HR and administrators can view and manage employee records. Employees cannot browse
  records.
- Store employee records first. Do not create employee login accounts as part of enrollment.
- Initial fields: employee number, legal name, preferred name, work email, department,
  job title, employment status, start date, and manager.
- Do not collect home addresses, personal phone numbers, government IDs, compensation,
  bank details, health, or accommodation information in this phase.

## Current security boundary

The current site is a static prototype. Its `test` / `admin` credentials are in browser
JavaScript, and its `sessionStorage` guard can be bypassed or forged. The employee rows
are hardcoded samples. Neither the login nor the page guard authenticates anyone to a
server, so they must not protect real employee data.

The Supabase project URL is an identifier, not a credential. No key was provided or used.
The browser may eventually contain a Supabase **publishable** key; it must never contain
the project secret key. A publishable key does not authenticate an employee or authorize
access by itself—Supabase Auth and Postgres grants/RLS do that.

## Recommended access model

1. Replace demo sign-in with Supabase Auth before enabling the live records page.
2. Create Auth accounts only for the HR/admin operators in the first phase, using a
   trusted, controlled setup. There is no public sign-up.
3. Keep authorization roles server-controlled (for example, `hr` and `admin` in
   `app_metadata` or an unexposed role table). Never authorize from user-editable profile
   metadata or a value supplied by the browser.
4. Enable Row Level Security on every exposed table. For `employees`, allow only
   authenticated HR/admin users to select, insert, and update rows. Do not grant delete;
   archive or change employment status instead.
5. Revoke unneeded `anon` and `authenticated` table grants as well as writing policies.
   RLS does not remove SQL grants, so test both layers.
6. Protect every route in the UI for usability, but treat the database policies as the
   actual security boundary.

## Proposed records

Use a versioned SQL migration for a table such as `public.employees`:

| Column | Suggested type | Rule |
|---|---|---|
| `id` | `uuid` | Generated primary key |
| `employee_number` | `text` | Required and unique |
| `legal_name` | `text` | Required |
| `preferred_name` | `text` | Optional |
| `work_email` | `text` | Required; unique case-insensitively |
| `department` | `text` | Required |
| `job_title` | `text` | Required |
| `employment_status` | checked text or enum | `active`, `loa`, or `resigned` |
| `start_date` | `date` | Required |
| `manager_id` | `uuid` | Optional self-reference to another employee |
| `auth_user_id` | `uuid` | Nullable unique reference to `auth.users`; unused until employee accounts are approved |
| `created_at`, `updated_at` | `timestamptz` | Set/maintained by the database |
| `created_by`, `updated_by` | `uuid` | Authenticated operator; set/maintained by the database |
| `archived_at` | `timestamptz` | Nullable; preserves history instead of hard deletion |

Validate required fields and status in Postgres as well as in the UI. Treat work email and
names as personal information: return only fields needed by this screen and restrict
access to the HR/admin policy. Do not expose an unrestricted view that bypasses RLS.

## Enrollment and change flow

1. An authenticated HR/admin user opens the enrollment form.
2. The browser validates for immediate feedback; the database repeats all required checks.
3. Insert only the allowlisted fields. The database sets the actor and timestamps.
4. Show a success state only after Supabase confirms the insert. On failure, keep the form
   values and show a safe, actionable error; never report a false success.
5. Use update/status/archive operations for changes. Do not hard-delete records from the
   client.
6. Record create, update, and archive events in an append-only audit table, including actor,
   employee ID, action, changed field names, and timestamp. Restrict audit reads to admins;
   do not copy sensitive field values into logs.

## Employee accounts later

When employee accounts are approved, add a separate invite flow. Disable public
registration. A server-side Supabase Edge Function should verify the caller's Supabase
JWT and HR/admin role, validate the email and employee record, then send an invite using
the Supabase Auth Admin API. It must never accept a role from the client. Keep the
Supabase secret key in Edge Function secrets only; make the operation idempotent and audit
who sent it. Link the accepted Auth identity to `employees.auth_user_id` through a trusted
flow. Deactivate access when employment ends while preserving the HR record.

Because the selected policy gives employees no records access, do not add an employee
`SELECT` policy unless that policy changes explicitly.

## Delivery sequence and gates

### 1. Project and identity setup

- Confirm the supplied project is the intended production target and create a separate
  development/staging target before testing writes.
- Configure allowed redirect URLs, email verification, password/recovery policy, and
  invite-only registration.
- Provision HR/admin Auth accounts and require MFA for those privileged accounts.
- Use current Supabase publishable/secret keys. Treat any secret key and database
  connection string as server-only.

### 2. Database migration

- Commit migrations for the employee table, status constraints, case-insensitive email
  uniqueness, role source, and append-only audit log.
- Enable RLS and explicitly revoke/grant table privileges in the same migration.
- Add separate policies for each permitted operation. No anonymous access; no employee
  access; no client delete policy.

### 3. Authentication and records UI

- Remove the hardcoded login, client-side attempt lockout as a security control, and
  `sessionStorage`-based authorization.
- Use Supabase Auth for operator sign-in/sign-out. Keep browser route guards as UX only.
- Call the database using the publishable key and the signed-in user's Auth token; rely on
  RLS for authorization.
- Keep secrets out of source, static configuration, browser storage, and logs. A static
  app can expose a publishable key by design; it cannot safely hold a secret key.
- Add a restrictive Content Security Policy and avoid unsafe HTML rendering. If the
  system later stores higher-risk data or needs privileged operations, move those
  operations behind a trusted server/Edge Function rather than relaxing RLS.

### 4. Security verification before real data

- Anonymous requests cannot select, insert, update, or delete employee rows.
- An authenticated non-HR account cannot read or mutate employee rows.
- HR can read, insert, and update only the approved fields; delete remains denied.
- A user cannot self-assign HR/admin, alter audit attribution, or link another user's
  Auth identity.
- Test malformed values, duplicate employee numbers/emails, concurrent submissions,
  expired sessions, and failed network requests.
- Run Supabase database policy tests (`supabase test db`) against the migration, including
  allow and deny cases for each operation.
- Verify no secret key appears in the repository, browser requests, or built assets.

Do not import production employee data until the authentication, grants, RLS policies,
and allow/deny tests pass.

## Supabase references

- [Row Level Security: grants, policies, and database tests](https://supabase.com/docs/guides/database/postgres/row-level-security)
- [Supabase API keys: publishable keys are public; secret keys bypass RLS](https://supabase.com/docs/guides/getting-started/api-keys)
- [Custom claims and role-based access control](https://supabase.com/docs/guides/api/custom-claims-and-role-based-access-control-rbac)
- [Auth multi-factor authentication](https://supabase.com/docs/guides/auth/auth-mfa)
- [Edge Function environment variables and secrets](https://supabase.com/docs/guides/functions/secrets)
- [Auth Admin: inviteUserByEmail](https://supabase.com/docs/reference/javascript/auth-admin-inviteuserbyemail)
