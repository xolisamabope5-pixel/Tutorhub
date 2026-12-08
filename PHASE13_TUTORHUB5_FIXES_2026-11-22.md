# TutorHub5 local fixes — 22 November 2026

## Changes in this package
- Learner lesson lists now prioritize the persisted `Live` lesson status over the scheduled clock, so a tutor who starts early can be seen by learners.
- Learner lesson lists refresh every 12 seconds while the page is open, allowing an active learner to see a newly started lesson without navigating away.
- LiveKit token authorization now treats an authenticated platform admin as a provider participant, matching the start-live route's role allowance.
- LiveKit attendance webhook no longer closes a lesson when the tutor sends a `participant_left` event. A tutor may reconnect; the session is closed on LiveKit's `room_finished` event instead.
- Learner assignment pages have a consistent navy/white responsive visual treatment, including assignment cards, detail pages, document assignment actions, attachment download panels, answer fields, and result panels.
- Relative assignment attachment/document paths are resolved against the configured API base URL.
- The older learner assignment detail page now posts to the backend's actual `/api/submissions/create` endpoint (instead of the nonexistent `/upload` path), and sends each question's real ID.
- Learner assignment submission remains unauthenticated at the submission endpoint as requested; the server still checks that the supplied learner ID is enrolled in the assignment class. This is not strong identity verification and should be reviewed before production.

## Validation performed
- Node syntax checks passed for the changed backend route files and server entry point.
- Babel JSX parsing passed for changed learner pages, LiveLessonRoom, and TutorClassroom.
- A full Vite production build could not be completed in this environment because the ZIP's installed `node_modules` are Windows-targeted and the Linux optional native Rolldown binding is absent. Reinstall dependencies on the user's Windows machine with `npm install` before building.

## LiveKit status — not yet end-to-end verified
This source package contains LiveKit Cloud client/server integration, but the following still require the user's actual local LiveKit Cloud credentials and two browser accounts:
1. Confirm `LIVEKIT_URL`, `LIVEKIT_API_KEY`, and `LIVEKIT_API_SECRET` are present in the user's local `server/.env` (never share the secret).
2. Start backend and frontend locally.
3. Start a lesson as tutor and join it as a learner from a separate account/browser.
4. Verify camera, microphone, remote audio/video, chat, screen share and reconnect behaviour.
5. Configure the LiveKit Cloud webhook to the publicly reachable backend `/api/livekit/webhook` endpoint before validating automatic attendance. A localhost URL cannot receive Cloud webhooks without a secure tunnel.

No credentials, `.env` file, or `node_modules` folder are included in this ZIP. Existing database data is not changed by these source edits.
