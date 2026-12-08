# TutorHub + LiveKit Cloud — Local Testing

## Credentials

Copy the three LiveKit entries from `server/.env.example` into your existing `server/.env` and replace the placeholders with values from your LiveKit Cloud project. Keep all existing MongoDB, JWT, Cloudinary, and other settings. Do not put `LIVEKIT_API_SECRET` in the client or any `VITE_` variable.

- `LIVEKIT_URL`: the LiveKit Cloud WebSocket URL (`wss://...`).
- `LIVEKIT_API_KEY`: project API key.
- `LIVEKIT_API_SECRET`: matching project API secret.

## Install dependencies

In separate terminals or sequentially:

```powershell
cd server
npm install
cd ..\client
npm install
```

## Run locally

Terminal 1:

```powershell
cd server
npm start
```

Terminal 2:

```powershell
cd client
npm run dev
```

Open the Vite URL shown in the terminal. Sign in with a tutor account, open the class, and click **Start Live Lesson** on an upcoming lesson. This marks the lesson Live and opens the LiveKit room inside TutorHub. The lesson then appears in the learner's **Live Now** list; an enrolled learner can click **Join Live Lesson** from a second browser/profile or device. Browser camera/microphone permissions are required.

## LiveKit Cloud attendance webhook

For real connection-based attendance, configure a webhook in the LiveKit Cloud project to send events to:

`https://YOUR_PUBLIC_BACKEND_HOST/api/livekit/webhook`

Subscribe to `participant_joined` and `participant_left`. The webhook is verified using the same API key and secret configured in the backend. Local attendance webhook testing requires a publicly reachable local backend or a secure tunnel; local room/media testing itself does not require the webhook to be public.

The backend creates an attendance session when the tutor's actual `participant_joined` event arrives, pre-populates enrolled learners as Absent, then updates their join/leave periods from LiveKit webhook events. A learner who never joins remains Absent. This must still be tested against the actual LiveKit Cloud webhook delivery before attendance is considered production-ready.

## Test checklist

1. Tutor starts and joins a lesson; confirm the LiveKit room connects.
2. Learner joins from a second browser/device; confirm both participants see/hear each other.
3. Test mute, camera, screen share, and in-room chat.
4. Draw on the board from the tutor; confirm the learner sees updates. Test learner drawing permission.
5. Present a publicly accessible PDF URL and test page synchronization. Some document hosts block iframe embedding.
6. Test local recording in desktop Chrome/Edge. Select the TutorHub tab/window and enable tab audio if offered. Confirm the WebM downloads and plays.
7. Configure the public webhook and verify attendance join, reconnect, leave, and absent learners in MongoDB.

## Known limitations / do not assume

- A local browser session alone cannot receive LiveKit Cloud webhooks at `localhost`; use a public backend URL or secure tunnel for webhook attendance tests.
- Recording uses browser screen/tab capture and microphone capture. Browser support and captured audio vary; test on desktop Chrome/Edge.
- Shared documents must be reachable by all participants and permit iframe embedding for in-app display.
- Do not deploy publicly until the two-user call, recording, and webhook attendance have been tested.
- The `livekit/` Docker files are for optional self-hosting and are not needed when using LiveKit Cloud.


## Learner assignment submissions

The assignment answer submission endpoint no longer requires a learner bearer token. Learners can submit their answers directly from the assignment page. The backend still checks that the supplied learner ID is enrolled in the assignment's classroom and that the assignment exists. Because this endpoint does not authenticate the person submitting, it is a convenience flow rather than strong identity verification: anyone who obtains a learner ID and assignment ID could attempt to submit as that learner. For production use, consider a per-learner submission link/code or restore authenticated learner identity.
