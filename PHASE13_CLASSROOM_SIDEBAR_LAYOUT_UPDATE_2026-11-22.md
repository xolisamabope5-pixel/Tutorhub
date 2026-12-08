# TutorHub classroom sidebar layout update — 22 November 2026

Based on `TutorHub5-LiveKit-Classroom-Upgrade-FIX2.zip`.

## Changes
- Reworked the classroom's left sidebar into a wider Features panel.
- Whiteboard and Documents remain the main teaching surface to the right.
- Moved People into the left sidebar below Features; participant names and the local microphone state remain visible there.
- Moved Class Chat into the left sidebar below People, with its message list and send form.
- Removed People and Chat as main-canvas tabs so opening either no longer replaces or shrinks the teaching surface.
- Kept tutor-only Attendance and Raised Hands feature entries.
- Kept the microphone, camera, screen-share, tutor-only recording, and learner raise-hand controls in the separate bottom control dock.
- Added responsive sidebar sizing for smaller screens.

## Files changed
- `client/src/components/LiveLessonRoom.jsx`
- `client/src/styles/live-lesson-room.css`

## Verification
- Source-level JSX structure and CSS were reviewed after the change.
- A full Vite production build was not completed in this environment because `npm ci` did not finish before the install timeout. Run `npm ci` and `npm run build` locally before deployment.
- LiveKit media, chat delivery, participant updates, and browser layout still require a two-user browser test. This ZIP does not claim those runtime behaviours have been end-to-end tested.
