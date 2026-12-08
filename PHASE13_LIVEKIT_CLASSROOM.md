# Phase 13 — LiveKit live classroom

Replaced the remaining Jitsi lesson launchers in tutor, owner and learner lesson views with a LiveKit-powered classroom component.

## Included in this source update

- Backend-generated LiveKit access tokens using `livekit-server-sdk`; the secret stays on the backend.
- Role and enrolment checks before issuing a room token.
- Camera/microphone publishing, participant tiles, screen sharing and in-room chat.
- Shared teaching canvas with pen, highlighter, eraser, colour and brush size, text/equation notes, line and rectangle tools, clear-board action and tutor-controlled learner drawing permission.
- Public PDF/document URL presentation with synchronized page navigation.
- Tutor-side browser local recording using screen/tab capture and microphone, with a local WebM download. No Egress or TutorHub recording storage is used.
- Signed LiveKit `participant_joined` / `participant_left` webhooks wired into attendance session creation and learner join/leave duration updates; attendance is recorded after media connection is established.
- Self-host configuration example under `livekit/` and environment setup in `LIVEKIT_SETUP_AND_LIVE_CLASSROOM.md`.

## Setup still required before production

The build environment could not reach npm's registry, so the SDK packages could not be downloaded and the lockfiles could not be regenerated. Run `npm install` in both `server` and `client` folders before deploying. Then configure the self-hosted LiveKit server, TLS/WSS, UDP media ports and the three backend environment variables described in the setup guide.

This ZIP contains the integration source, not a running LiveKit server. LiveKit connectivity, camera/mic, screen share, simultaneous rooms, PDF embedding and recording must be tested on the deployed VPS and target browsers. Browser screen recording is most dependable on desktop Chrome/Edge; mobile browser support is restricted and must be verified separately.
