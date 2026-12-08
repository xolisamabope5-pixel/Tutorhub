# TutorHub Phase 5 — Assignments, Results Visibility & Live Lessons

## Implemented in this phase

- Added `resultVisible` and `resultVisibleAt` to each submission. Existing submissions default to hidden, so no existing marks are exposed automatically.
- Marking a submission saves its mark/feedback and keeps the result hidden until the tutor releases it.
- Tutor assignment performance page now has bulk **Release all marked results** and **Hide all results** controls, plus an individual release/hide control for each marked learner.
- Learner Results page shows only that learner's marked submissions where `resultVisible` is true. It displays overall mark, percentage, tutor feedback and question marks.
- Added Results to the learner sidebar and Assignments / Submissions / Results & Analytics entries to the tutor sidebar.
- If a tutor changes a previously marked submission, its result is hidden again until explicitly released.

## Live lesson direction — native TutorHub classroom

The intended implementation is a TutorHub-branded classroom powered by a self-hosted BigBlueButton (BBB) conferencing backend. TutorHub remains the application shell and controls scheduling, classroom membership, lesson access, attendance records and links to recordings. BBB provides the real-time media and teaching tools.

### Learner/tutor experience

- Join from inside TutorHub; do not send users to a generic Jitsi meeting tab.
- Tutor controls: start/end lesson, mute controls, screen share, whiteboard, presentation upload, polls, hand raise, participant list and chat.
- Learner controls: join/leave, microphone/camera permissions, hand raise, polls, chat and presentation/whiteboard view.
- Attendance captured from meeting join/leave events and associated with the TutorHub lesson and classroom.
- Role-based meeting access: only the assigned tutor/centre staff and learners enrolled in that classroom.

### Recording plan

BBB recording must be enabled on the BBB server. TutorHub should receive the recording-ready event, associate the recording with the lesson, and then send it to the provider's connected YouTube channel through YouTube Data API OAuth. Store YouTube video ID, privacy setting, lesson ID and upload status in TutorHub; embed the video inside the lesson page. Unlisted videos are link-accessible and are not equivalent to private access control, so the privacy choice must be explicit.

### Infrastructure required before enabling live meetings

- A dedicated supported Linux server/VM with a public DNS name and valid TLS certificate.
- BigBlueButton installed using its supported installation process, with required firewall/network ports open and adequate bandwidth/CPU/RAM for expected concurrent rooms.
- BBB API secret stored only in backend environment variables; never expose it in browser code.
- Backend meeting-creation/join endpoints that sign BBB API requests and verify TutorHub enrolment/roles before returning join URLs.
- Webhook/event receiver for attendance and recording-ready events, protected against forged requests.
- YouTube OAuth consent, encrypted refresh-token storage and channel authorization per provider (or a clearly disclosed platform-owned channel).
- Consent notice for recording, retention policy, and controls to delete or unpublish recordings.

**Important:** This phase does not claim that BBB or YouTube recording is live. Those features need the above server, credentials, OAuth and end-to-end tests. Do not show a working recording toggle until the recording pipeline is deployed and verified.

## Verification status

- Backend route/model JavaScript syntax checked with Node.
- Frontend production build could not be completed in this environment because dependency installation did not finish and Vite was unavailable. Run `npm ci` then `npm run build` in `client` before deployment.
- Database migration is not required for MongoDB documents; existing documents use the schema default `resultVisible: false` when read through Mongoose.
- Existing API routes in this project are not consistently protected by authentication middleware. Before public deployment, enforce tutor ownership and learner identity at the API boundary; do not rely only on client-side role checks.
