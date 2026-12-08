# TutorHub Live Lessons — self-hosted Jitsi + Jibri

## What is implemented in this phase

- Tutor-created lessons receive a unique, unpredictable Jitsi room name on the server.
- Tutor and learner classroom screens open the configured Jitsi domain inside TutorHub instead of sending users to a new tab.
- Lesson listing is authenticated and restricted to the assigned tutor/owner, an enrolled learner, or an admin.
- Lesson creation and deletion remain restricted to the tutor assigned to that class (or an admin).
- Independent private tutors use the same TutorClassroom teaching workspace as centre tutors: announcements, materials, assignments, submissions, results, lessons, and people. Assignment creation already uses the authenticated tutor identity; material uploads now require authentication and class ownership.
- Lesson duration is now persisted by the Lesson model.

## Important deployment distinction

The application code is ready to point at a self-hosted Jitsi server, but this ZIP cannot install software on your VPS or create DNS records. Until you configure `VITE_JITSI_DOMAIN`, the frontend falls back to `meet.jit.si` for development. **Do not treat that public fallback as your production self-hosted service.**

Jitsi and Jibri are open-source and have no per-user or per-meeting licence charge. They still consume your VPS resources, bandwidth, disk and electricity. Multiple meetings can run at once through Jitsi Videobridge. Each simultaneous server-side recording needs its own available Jibri recorder; one recorder does not mean unlimited simultaneous recordings.

## Frontend environment

Set this in the frontend deployment environment (and in local `client/.env.local` for testing):

```env
VITE_JITSI_DOMAIN=meet.yourdomain.co.za
```

Use only the hostname, without `https://` and without a trailing slash. Rebuild/redeploy the Vite frontend after changing it because `VITE_` variables are compiled into the client bundle.

## Self-host Jitsi

Use the official Docker deployment maintained by the Jitsi project:

- Repository: https://github.com/jitsi/docker-jitsi-meet
- Installation guide: https://jitsi.github.io/handbook/docs/devops-guide/devops-guide-docker/

Recommended deployment sequence:

1. Provision a Linux server/VM for the media service. For production, keep the media service separate from the TutorHub API/database where practical.
2. Create a DNS `A` record for `meet.yourdomain.co.za` pointing to the media server's public IP.
3. Clone the official `docker-jitsi-meet` repository and follow its current `.env` generation and TLS instructions. Do not use an old copied compose file; the official repository's environment variables and compose services evolve.
4. Configure the public hostname, HTTPS, a strong `JWT_APP_SECRET` only if JWT authentication is enabled, and the desired meeting authentication policy.
5. Open the ports required by the official guide. In the standard deployment, HTTPS uses TCP 443 and WebRTC media uses UDP 10000; confirm the complete current port list in the official guide and your firewall before launch.
6. Start with the official compose file and verify a two-person meeting from different networks and devices.
7. Set `VITE_JITSI_DOMAIN` to the DNS hostname and redeploy TutorHub frontend.

Do not expose Prosody, Jicofo, internal XMPP credentials, or Jibri control interfaces publicly. Use strong generated secrets and restrict administration endpoints to the private network.

## Server-side recording (Jibri)

Jibri is the Jitsi recording component. Enable it using the Jibri configuration and compose service documented by the official Docker deployment. Jibri runs a headless browser and media encoder, so it needs dedicated CPU/RAM and a writable recording volume. The Jitsi web UI exposes its recording controls only when the server-side recording service is correctly configured and registered.

Capacity rules:

- Multiple live rooms: provision Jitsi Videobridge capacity based on expected concurrent participants and bitrate, then load-test.
- Multiple recordings at once: provision one available Jibri instance per simultaneous recording (or a tested recorder pool); do not assume one Jibri can record multiple rooms simultaneously.
- Keep recordings on a dedicated volume with retention/backup rules. Monitor free disk space and alert before the volume fills.
- Do not enable recording in production until a complete recording has been started, stopped, processed and played back successfully on Android, iPhone, tablet and desktop.

## Recording library workflow

The current TutorHub lesson model already supports a recording URL and the classroom provides a field to attach a YouTube recording link. This preserves the existing decision to keep long-form video hosting outside MongoDB/Cloudinary and store a playback link in TutorHub. In this phase, Jibri creates the server-side recording file; the operator/tutor must upload the processed recording to the chosen video host and paste its playback URL into the lesson. Automatic YouTube upload and automated Jibri lifecycle orchestration are **not** claimed as implemented.

## Private tutor teaching permissions

Independent private tutors have the provider teaching workspace, not the learner workspace. They can create their own classes and, within classes assigned to their tutor account, create announcements, upload learning materials, create assignments, review submissions, mark work, control result visibility, and schedule lessons. Centre tutors continue to work only within their assigned centre classes. Learners remain view-only for teaching content and can submit their own work.

## Validation performed for this source update

- Frontend JSX/JS syntax transpilation and backend `node --check` should be run after installation (see the handoff notes).
- No production Jitsi host was available in this workspace, so DNS/TLS, multi-network WebRTC, Jibri recording, concurrent-room load, and real-device playback have not been end-to-end tested here.
