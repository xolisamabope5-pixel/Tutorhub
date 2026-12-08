# TutorHub Upgrade – Phase 2 (Inbox foundation)

## Implemented
- Added a persistent Inbox route and responsive TutorHub-styled messaging interface.
- Added MongoDB Conversation model with participant-scoped conversations and message read markers.
- Added authenticated Inbox API: contacts, list conversations, open conversation, start conversation, send message, and mark read.
- Added relationship checks for learner ↔ assigned tutor/centre admin and centre staff ↔ learners/staff in the same centre.
- Added short-lived JWTs to successful learner and tutor logins while preserving existing response objects and account fields.
- Updated learner and tutor login clients to retain the returned token; existing users can sign in again to receive a token without changing their account.
- Added Inbox links to learner, tutor and centre-admin sidebars. Super Admin can contact providers through the existing admin JWT.

## Deployment notes
- Deploy backend and frontend together. Inbox API is mounted at `/api/inbox`.
- Existing browser sessions created before this change do not contain a messaging token. Sign out and sign in once after deployment to refresh the session; this does not modify or recreate the account.
- This phase stores text messages in MongoDB. Attachments, realtime sockets/push notifications, and moderation/reporting are not included yet.
- Existing `JWT_SECRET` and `MONGO_URI` environment variables are required. No `.env` or secrets are included.

## Validation
- Node syntax checks passed for changed backend files.
- JSX transpile/parse checks passed for all frontend `.js` and `.jsx` source files.
- A full production build and live MongoDB integration test were not run in this environment.
