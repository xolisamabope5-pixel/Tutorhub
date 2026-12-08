# Phase 10.6 — Live lessons and independent tutor teaching

Implemented in this source snapshot:

- Self-hosted Jitsi hostname is configurable through `VITE_JITSI_DOMAIN`.
- Tutor and learner meeting overlays now embed the configured Jitsi room inside TutorHub.
- Lesson rooms are generated server-side using cryptographically random room IDs.
- Lesson list access now requires a valid JWT and checks tutor ownership or learner enrolment.
- Lesson creation uses the authenticated tutor ID rather than trusting a tutor ID supplied by the browser.
- Lesson duration is stored in MongoDB.
- Material upload now requires a valid tutor/owner/admin JWT, verifies class ownership, and uses the authenticated user as uploader.
- Independent private tutors retain the teaching tools in the tutor classroom: announcements, materials, assignments, submissions, results, lessons, and people. Assignment creation/marking/release APIs already support teacher/owner roles and class ownership.
- Added `JITSI_SELF_HOSTING_DEPLOYMENT.md` and `client/.env.example`.

## Validation

- All frontend JS/JSX files passed TypeScript transpilation syntax checks.
- `node --check` passed for changed backend routes and model.
- Full Vite build was not run because `client/node_modules` is not present in this workspace.
- No live MongoDB, Cloudinary, Jitsi, Jibri, DNS/TLS, real-device, or concurrent-load test was possible here.

## Not yet automated

- This source update does not install Jitsi/Jibri onto the VPS; DNS, TLS, firewall, and official Docker deployment must be completed on the server.
- Jibri's recording button will become available once Jibri is correctly deployed and registered. TutorHub's existing recording-link workflow is retained: upload the processed Jibri recording to YouTube and paste its link into the lesson. Automatic YouTube upload and a TutorHub-controlled Jibri recording API are not implemented in this phase.
- Multiple live rooms are supported by Jitsi's multi-room architecture, but actual simultaneous participant/recording capacity depends on server resources and must be load-tested. Each simultaneous recording needs an available Jibri recorder.
