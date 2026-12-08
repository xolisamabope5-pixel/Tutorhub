# TutorHub Phase 9 — dashboard, API routing and inbox fixes

## Important discovery: why old classrooms and assignments appeared
The Phase 8 frontend contained dozens of hard-coded requests to the old hosted API (`tutorhub-api-bz1y.onrender.com`). The local MongoDB reset only cleared the local `tutorhub` database. Tutor and learner pages were still reading the separate hosted database, which is why old classrooms, learners and assignments appeared after a new local provider login.

All frontend API requests in the source now use the shared `API_URL` setting. `client/.env.local` explicitly points local development to `http://localhost:5000`. This means local TutorHub4 uses the local backend and the reset `tutorhub` database. Restart Vite after applying the package. Do not use the hosted site when checking the local reset.

## Changes in this package
- Tutor login rebuilt with the same TutorHub sign-in layout and form styling as learner login; includes loading and inline error states.
- Super Admin dashboard now has separate Overview, Applications, Tuition Centres, Private Tutors and Payments views. Selecting a view hides the other dashboard sections. Overview is statistics only.
- Fixed the Super Admin tuition-centre fetch: it was sending a request body with a GET request, which browsers reject.
- Admin sidebar links now target the correct dashboard views.
- Replaced frontend references to the old hosted API with the central API URL, including class, learner, assignment, submission, payment, lesson, provider, settings and inbox-related pages.
- Redesigned the public footer with a responsive multi-column layout and Solethu Labs branding.
- Inbox now supports text plus PDF, DOC, DOCX, JPG, PNG, GIF and WEBP attachments (maximum 12 MB per file), with image previews and attachment links.

## Configuration to preserve
- Keep the existing `server/.env` file, including the working MongoDB URI, JWT secret and admin settings. It is intentionally not included in this ZIP.
- For local development, `client/.env.local` sets `VITE_API_URL=http://localhost:5000`.
- Do not run `npm run reset:platform` again. The local database reset has already been completed.

## Validation performed
- All backend JavaScript files passed `node --check`.
- All frontend JavaScript/JSX files passed a TypeScript parser/transpile syntax check.
- A full Vite production build and live MongoDB/API end-to-end test were not run in this environment. Those still need to be run on the user's machine against their actual `.env` and MongoDB connection.
