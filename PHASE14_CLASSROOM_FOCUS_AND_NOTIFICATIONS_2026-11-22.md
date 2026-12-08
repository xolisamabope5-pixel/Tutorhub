# TutorHub Phase 14 — Focused Live Classroom and Notifications

Date: 22 November 2026

## Classroom layout

- Adopted the selected Option A layout.
- Left rail order is Features, People, then Class Chat.
- Whiteboard/document workspace uses the remaining main area.
- Board tools remain in a compact strip below the whiteboard, not over the writing surface.
- Microphone, camera, screen-share, raise-hand and tutor recording controls remain in a separate bottom dock.
- Removed the outer overlay padding/gap so the classroom fills the screen without a second visual frame.
- Reduced visual separators and toolbar sizing to keep the board dominant.
- No notification pop-ups or sounds are introduced during a live lesson; the live chat remains visible in the sidebar.

## Notification centre

- Added authenticated `GET /api/notifications` and `PATCH /api/notifications/read` endpoints.
- Added per-user/per-role last-seen state in `NotificationState`.
- Notification feed includes recent class announcements, assignments, materials, lessons, released learner marks, tutor submission activity, and unread Inbox messages.
- Added a notification centre to the learner, tutor and owner workspace sidebar with unread count, polling every 60 seconds, and links to the relevant workspace area.
- Opening the notification centre marks the current feed as seen. No toast popups or sounds are used.
- Inbox notification links can open the matching conversation.

## Verification and limitations

- Backend JavaScript syntax checks passed for the notification route, state model and server entry point.
- A frontend production build was not run because the client dependencies are not installed in this workspace. Run `npm ci` and `npm run build` from `client` before deployment.
- The notification feed must be tested against the connected MongoDB data and real learner/teacher/owner accounts. Data visibility depends on class membership and the existing assignment, material, lesson, submission and inbox records.
- LiveKit connection, multi-user chat, media publishing, document sync and recording were not re-tested as part of this layout/notification change.
