# Phase 13 local fixes — 21 November 2026

- Added a tutor-only `POST /api/lessons/:id/start-live` endpoint. It verifies lesson ownership, checks LiveKit Cloud environment settings, marks the lesson `Live`, and returns the updated lesson.
- Changed the tutor upcoming-lesson action to **Start Live Lesson**. It calls the start endpoint before opening the embedded LiveKit classroom.
- Lesson status now prioritizes the persisted `Live` and `Completed` states so learners can see a lesson that the tutor starts early in the Live Now list.
- Removed the learner bearer-token requirement from `POST /api/submissions/create`. The route still validates assignment existence and learner enrollment in the assignment classroom. This does not strongly verify the submitter's identity; see the LiveKit local testing guide.
- The existing assignment submission UI already sends the learner and assignment IDs, so no extra login token is needed for this POST request.

Validation: `node --check` passed for the changed backend route files. Full frontend build and actual two-account LiveKit Cloud testing have not yet been completed.
