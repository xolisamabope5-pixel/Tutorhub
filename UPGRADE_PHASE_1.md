# TutorHub upgrade — Phase 1 foundation

This revision starts implementing the approved tuition-centre / private-tutor / learner direction while preserving the existing account model and classroom/payment code.

## Implemented in this revision

- Learner registration has been redesigned around a short learner profile (name, surname, grade), email/password credentials, provider type selection, provider selection, provider options, provider bank details, and payment-proof submission.
- Provider discovery API supports approved tuition centres and approved independent private tutors.
- Provider options and bank details are returned only after the learner selects a specific provider.
- Tuition-centre and private-tutor providers share the existing provider workspace model. New provider registrations can identify as a tuition centre or independent private tutor; both continue through TutorHub payment proof and Super Admin approval.
- New learner records are linked to the selected provider. Private-tutor learners are assigned to that tutor; tuition-centre learners can be assigned to an approved centre tutor or centre owner.
- New learner accounts use email as their login identifier. Existing learner username login remains accepted by the API for backward compatibility.
- Tutor login accepts email; tutor usernames are mirrored from email for compatibility with legacy integrations.
- Legacy learner fields (`school`, `subjects`, `username`, existing provider links) remain compatible and are not required for the new learner registration flow.
- Provider type defaults to tuition centre for legacy Program records that predate the new provider-type field.

## Important remaining work

This is a foundation revision, not the full product upgrade yet. The following work still needs implementation and deployment configuration:

- Full role-based authorization and provider-level data isolation across every existing API route.
- Complete provider application review screens, subscription lifecycle and billing enforcement for both provider types.
- Inbox UI, message persistence, attachment handling, notifications and authorization.
- Results pages and remaining assignment analytics/marking polish.
- BigBlueButton server deployment and integration. BigBlueButton requires a separately hosted server and meeting API credentials; it is not bundled into the application ZIP.
- YouTube recording upload integration. This requires a configured YouTube OAuth/channel and recording pipeline; this revision does not claim recording is active.
- Forgot-password email delivery and secure reset-token workflow.
- Full consistent sidebar/navigation and responsive styling across every legacy screen.
- End-to-end testing against a staging MongoDB database and the production-like hosting environment.

## Running locally

Use two terminals:

1. `cd server` → `npm install` → configure `server/.env` → `npm start`
2. `cd client` → `npm install` → set `VITE_API_URL` if needed → `npm run dev`

Do not put production credentials in the ZIP. Existing accounts and production data should be backed up before deploying schema/index changes.
