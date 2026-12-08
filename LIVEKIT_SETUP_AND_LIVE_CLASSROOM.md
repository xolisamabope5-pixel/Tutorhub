# TutorHub LiveKit Live Classroom — Phase 13

## What is included

- Replaces the old Jitsi meeting iframe in tutor, owner and learner classroom lesson entry points with the LiveKit web client.
- Server-issued, short-lived LiveKit access tokens. API credentials remain on the backend.
- Role-checked lesson access: the assigned provider or an enrolled learner only.
- Live audio/video, participant video tiles, microphone/camera controls, screen sharing, in-room chat.
- Shared TutorHub teaching canvas with pen, highlighter, eraser, colour, brush size, text/equation annotations, line/rectangle tools, clear board and tutor-controlled learner writing permission.
- Shared PDF/document URL presentation with synchronized page navigation. Use a URL accessible to all class members; private/local computer paths are not visible to learners.
- Tutor-controlled local recording using the browser's screen/tab capture and microphone. The tutor downloads the WebM file and uploads it to YouTube manually. TutorHub does not store lesson recordings and no LiveKit Egress service is used.
- Attendance session starts when the tutor joins a lesson; enrolled learners are logged when their LiveKit token is issued and their leave is recorded when they exit. Tutor exit closes the attendance session and calculates statuses.

## Required package installation

Network access was unavailable in the build environment, so package-lock files could not be regenerated here. Install the added dependencies before building/deploying:

```bash
cd server
npm install

cd ../client
npm install
```

The new package dependencies are `livekit-server-sdk` (server) and `livekit-client` (client).

## Server environment variables

Add these to the backend environment (Render or your VPS):

```env
LIVEKIT_URL=wss://live.tutorhubapp.co.za
LIVEKIT_API_KEY=replace_with_a_long_random_key
LIVEKIT_API_SECRET=replace_with_a_long_random_secret
```

`LIVEKIT_URL` is the public secure WebSocket URL reachable by browsers. Do not put the API secret in any `VITE_` frontend variable.

## Self-hosting LiveKit

Run LiveKit on a public VPS with a DNS record such as `live.tutorhubapp.co.za`, a valid TLS certificate, and UDP media ports reachable from the internet. LiveKit uses TCP 7880 for signaling by default, TCP 7881 as fallback, and a UDP media port range. Allow the selected range in both the VPS firewall and cloud firewall. Configure the reverse proxy to pass WebSocket upgrades to LiveKit. A TURN server may be needed for users behind restrictive networks. In `livekit/livekit.yaml`, replace the webhook `api_key` placeholder with the same API key used in the backend and replace `YOUR_BACKEND_DOMAIN` with the public backend hostname. This enables signed `participant_joined` and `participant_left` webhooks to drive attendance from actual established media connections, rather than from opening the lesson page or merely requesting a token.

A minimal configuration example is in `livekit/livekit.yaml`. Use a unique API key/secret in production and set the same pair in the backend environment. Never use the example development credentials in production.

## Browser recording note

The tutor must grant browser screen/tab capture permission and choose the TutorHub lesson tab/window. This records the rendered teaching board and presented document visible in that selected capture surface, plus selected tab audio and microphone audio where the browser supports it. Browser/device support varies; test Chrome/Edge desktop first. Mobile Safari and some mobile browsers restrict screen capture and MediaRecorder. The recording is saved locally as WebM; the tutor uploads it to YouTube and pastes the YouTube link into the lesson's recording field.

## Important deployment checks

1. Install dependencies in both folders and run the production frontend build.
2. Configure DNS, TLS, LiveKit API key/secret and UDP firewall rules.
3. Start two test accounts (one tutor, one enrolled learner) in separate devices/networks.
4. Verify camera, microphone, screen share, chat, whiteboard sync, PDF view/page sync and local recording.
5. Configure the LiveKit webhook URL exactly as shown in `livekit/livekit.yaml`, then confirm attendance join/leave rows and the tutor's end-of-lesson status calculations in MongoDB. The webhook must be reachable from the LiveKit server.
6. Test a few simultaneous rooms and monitor CPU, bandwidth and packet loss before increasing class capacity.

LiveKit software is open-source; VPS compute, public bandwidth, DNS/TLS and any TURN relay bandwidth are not free. Capacity is not guaranteed by this code and must be load-tested on the actual server.


## Current deployment choice: LiveKit Cloud

TutorHub is configured to use LiveKit Cloud for this rollout. The VPS/Docker section above is optional self-hosting guidance only and must not be followed for the current Cloud project. Follow `LIVEKIT_CLOUD_LOCAL_TESTING.md` for environment setup and local testing.
