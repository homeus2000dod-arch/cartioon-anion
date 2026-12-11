# Shared library setup (Supabase)

This folder contains the database foundation for CARTIOON-ANUON's shared content library.

## Safety notes

- This setup is not connected to the website until a Supabase project is created and its public project URL and anon/publishable key are configured in the client.
- Never put a Supabase service-role/secret key in website JavaScript, HTML, or this repository.
- The current browser-local library remains the fallback until integration is configured.
- The GitHub Pages production branch is not changed by this setup.

## Setup

1. Create a Supabase project at https://supabase.com/.
2. Open the project's SQL Editor.
3. Copy and run the complete contents of `schema.sql`.
4. In Authentication, create your own account and confirm the email if required.
5. Open the SQL Editor and find your account UUID in Authentication > Users.
6. Promote only your own account by running the statement at the bottom of `schema.sql`, replacing `YOUR-AUTH-USER-UUID` with that exact UUID.
7. Keep the project URL and public anon/publishable key ready for the next website integration step. Do not share a service-role key.

## Included database objects

- `profiles`: one profile per authenticated user; new users are assigned the `user` role.
- `content_items`: shared anime, cartoon, movie, series, and game records.
- `is_admin()`: server-side role check used by row-level security.
- Row-level security: visitors can read published content; only admins can insert, update, or delete content. Admins can also read drafts.

## Not yet implemented

The frontend has not yet been connected to Supabase Auth or this shared table. Until project credentials are configured and the frontend integration is added and tested, the existing local-browser manager remains local to that browser.
