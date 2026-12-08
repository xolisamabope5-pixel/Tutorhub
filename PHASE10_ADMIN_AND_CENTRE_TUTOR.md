# TutorHub Phase 10 — Super Admin rebuild and centre-tutor onboarding

## Implemented in this source package

- Replaced the previous Super Admin page with a clean, isolated workspace and persistent sidebar.
- Super Admin sections now render one at a time: Overview, Applications, Tuition Centres, Private Tutors, Centre Tutors, Payments, Platform Settings, Change Password, and Sign Out.
- Overview is statistics-only; it does not render application/provider lists below the cards.
- Removed the public Navbar, public Footer, and outer dashboard sidebar from `/admin`.
- Added centre-tutor registration as the third option on `/tutor-register`.
- Centre-tutor applicants select an active tuition centre and register with name, surname, email, and password. No TutorHub provider fee or payment proof is requested from them.
- Centre tutor accounts remain pending until the selected centre owner approves or rejects them.
- Added owner-authenticated routes that restrict applications and decisions to the authenticated centre owner's own centre.
- Added a Tutor Applications panel to the centre-owner workspace.
- Added the Centre Tutors directory to Super Admin as a view-only directory; approval remains with the centre owner.
- Added Create Class to the centre-owner sidebar. Owners can use their owner account to create and teach classes.
- Limited the centre tutor main sidebar to Overview and Create Class.
- Corrected overview calculations to distinguish centre learners from private-tutor learners and count centre tutors separately.

## Important deployment steps

1. Extract this ZIP over the existing `TutorHub4` project folder. Allow files to be replaced.
2. Do not delete or replace your existing `server/.env`, `client/.env.local`, MongoDB database, or uploads folder. This ZIP intentionally does not include local environment files or node_modules.
3. In PowerShell, open the server folder and run `npm install` only if dependencies need refreshing, then `npm start` (or your existing server start command).
4. In a second terminal, open the client folder and run `npm install` only if needed, then `npm run dev`.
5. Sign in to Super Admin and inspect each sidebar section. Test a centre tutor registration against an active tuition centre, then sign in as that centre owner to approve it.

## Data safety

- No database reset is included or required.
- Do not run `npm run reset:platform` for this update.
- Existing database records and credentials are intended to remain intact.

## Validation performed in the build workspace

- `node --check` passed for the modified Express route files and server entry point.
- TypeScript's JSX transpiler reported zero JavaScript/JSX syntax errors across `client/src`.
- A full Vite production build could not be run in this environment because npm dependency installation could not complete (the npm registry package was not available in the local cache and the network install timed out). Run `npm run build` locally before deployment.
- Live MongoDB/API workflows and browser end-to-end tests have not been run here. The centre owner approval flow should be tested with a real active centre before public release.

## Phase 10.1 follow-up
- Hardened centre tutor registration validation and duplicate-account handling. Pending approval is represented by `status: Pending`; `accountStatus` remains `Active` because its schema only supports the owner's Active/Blocked control. Login remains blocked by the Pending approval status until the centre owner approves.
- Added an owner-side **My Classes** sidebar destination and page. It lists classes created by the logged-in owner, shows grade/subject/learner count, opens the classroom, and provides a Create Class shortcut.
- Validation: backend syntax checks passed and all 53 client JS/JSX files transpiled without syntax errors. A live MongoDB registration/approval test and full Vite build were not run in this environment.
