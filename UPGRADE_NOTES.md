# TutorHub upgrade iteration

This package builds on the previously supplied `TutorHub-updated.zip`.

## Implemented in this iteration

- Added a persistent role-aware sidebar across platform admin, tuition-centre owner, tutor and learner dashboard routes. The sidebar collapses to a mobile drawer on smaller screens.
- Added a platform overview API for aggregate tuition-centre, private-tutor and learner counts. It returns aggregate counts rather than individual learner records.
- Added a Super Admin private-tutor list for independent owner accounts (`role: owner`, `programId: null`), with learner counts and status management.
- Added a payment-verification confirmation step before the Super Admin can approve an independent private tutor. The admin UI can open the tutor's submitted payment proof inside TutorHub.
- Added a reusable in-app resource viewer. Existing `target="_blank"` links are intercepted and displayed in an in-app overlay. Common `window.open` actions were converted to the same viewer event.
- Updated the learner Lessons page so Jitsi live lessons and lesson recordings open in an in-app overlay rather than a separate tab.
- Kept the embedded Jitsi iframe experience in tutor and learner classroom pages from the prior package.
- Kept the shared Back button's safe in-app fallback.
- Kept deployment secrets and uploaded personal documents out of the source package.

## Validation performed

- Parsed all 50 active frontend JavaScript/JSX files using the installed TypeScript parser: no syntax errors.
- Ran `node --check` on all backend JavaScript files: no syntax errors.
- A full Vite production build could not be run because dependency installation (`npm ci`) timed out in this environment. Install dependencies locally and run `npm run build` before deployment.

## Still outstanding before this can be called the complete requested upgrade

- End-to-end provider onboarding and public provider discovery/selection in learner registration.
- Provider-specific payment settings and complete learner payment routing for both tuition centres and independent tutors.
- Email-only login migration for all roles, including safe migration of existing accounts.
- Forgot-password token flow and actual email delivery configuration.
- Full deletion controls and verified cleanup for every database entity and Cloudinary/local uploaded asset.
- Complete regression testing against a live/staging MongoDB and Cloudinary account.
- Review of all existing links/media types to confirm every resource can render in-app; some file formats may require a download action or a dedicated viewer.

## Important data-model note

The current learner schema requires `programId` and `tutorId`, and the existing registration workflow is built around tuition-centre programs. Independent private-tutor learner ownership is therefore not fully implemented by this iteration. The platform overview reports zero private-tutor learners until the data model and learner application workflow are extended safely. Do not treat this ZIP as a completed production release for private-tutor learner onboarding.

## Deployment

Create `server/.env` from `server/.env.example` and add your own credentials. Do not commit `.env`, learner records, payment proofs or uploaded documents. Rotate any credentials that were present in the original archive if they are still active.
