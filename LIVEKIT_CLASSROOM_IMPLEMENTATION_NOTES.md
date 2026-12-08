# TutorHub LiveKit classroom implementation notes

## Classroom layout and controls
- Full-workspace teaching canvas with a collapsible left feature rail.
- Whiteboard is the default and largest workspace. Documents, participants, chat, attendance and raised hands open in the same workspace.
- The board and document annotation canvases remain mounted when switching tools so their current drawings are not discarded just by changing sidebar tabs.
- Pointer Events support mouse, touch and digital pen input. Pressure is used when the browser/device reports it; mouse/touch are fallbacks. Palm rejection is device/browser dependent and is not guaranteed.
- Tutors can present a publicly accessible PDF/document URL. The document is shown in the classroom with page controls and a transparent annotation layer for pen, highlighter and eraser. Tutor annotations and page/document changes are sent over LiveKit data messages to learners.
- Learners do not get the local recording control. Learners get Raise Hand; tutors see raised hands in the feature rail.
- Microphone and camera acquisition are attempted independently so one denied device does not block the other.

## Attendance connection
The backend exposes `POST /api/livekit/webhook` and verifies LiveKit's signed raw webhook payload. `server/server.js` mounts this route before `express.json()`, which is required for signature verification. The webhook handles participant joined/left and room-finished events, creates an attendance session, seeds enrolled learners as Absent, accumulates join/leave periods, and closes the session when the LiveKit room finishes. The lesson workspace includes a tutor-only attendance panel that polls the existing attendance sessions endpoint.

**Required Cloud configuration:** In the LiveKit Cloud project's webhook settings, configure a webhook URL that is publicly reachable, for example `https://YOUR_PUBLIC_BACKEND/api/livekit/webhook`, and subscribe to `participant_joined`, `participant_left`, and `room_finished`. Localhost is not reachable by LiveKit Cloud; local attendance webhook testing requires a secure public tunnel or a deployed backend. Ensure the same API key/secret pair is configured in the backend environment.

## Recording and device support
Local recording uses `getDisplayMedia` and `MediaRecorder`, which are not available on every mobile browser. It is tutor-only and records the selected screen/tab/window and any audio tracks the browser makes available, plus microphone audio when permission is granted. This is browser/device-dependent local capture, not server-side recording and not a universal mobile recording guarantee.

## Important limitations to validate in real devices
- Pressure depends on the pen hardware and browser reporting PointerEvent pressure. Palm rejection is not guaranteed.
- The document viewer uses browser PDF/document iframe support. Some external hosts block embedding (X-Frame-Options/CSP), and some non-PDF formats will not render. Use a public PDF URL or a host that permits embedding.
- Annotation coordinates are synchronized relative to the visible document viewport. Different page zoom levels/aspect ratios may need additional alignment work after cross-device testing.
- Camera/microphone publishing, device switching, audio playback, mobile camera selection and concurrent meeting capacity still require testing on actual supported devices and browsers.
- Attendance is not confirmed operational until the LiveKit Cloud webhook is configured and end-to-end join/leave/reconnect/report tests pass.

## Local test sequence
1. Copy `server/.env.example` to `server/.env` only if you do not already have an `.env`; otherwise add the three LiveKit values to your existing file without removing any other variables.
2. Start server and client locally.
3. Start a lesson as a tutor and join it.
4. Join from a separate enrolled learner account/browser.
5. Test mic/camera independently, then chat, board pen/highlighter/eraser, document presentation/page sync/annotations and Raise Hand.
6. Configure a public webhook endpoint and verify AttendanceSession entries, accumulated durations and final report after room completion.
7. Test on desktop Chrome/Edge and supported iOS/Android browsers before promising device compatibility.
