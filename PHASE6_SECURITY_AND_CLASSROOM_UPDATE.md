# TutorHub Phase 6 – Submission Security and Lesson Workflow

## Implemented in this phase

### Assignment submissions and results
- Learner submission creation now requires a valid learner JWT and checks that the learner is submitting for their own account.
- The learner must belong to the classroom attached to the assignment.
- Learner submission lookup and released-results lookup are restricted to the authenticated learner's own ID.
- Tutor analytics, submission lists, individual submission review, marking, and result visibility changes require an authenticated tutor/owner (or platform admin) session.
- Tutor operations verify that the authenticated tutor owns the assignment before exposing or changing learner work.
- Marking still calculates the total from per-question marks, validates each mark against the question maximum, and automatically resets visibility to hidden whenever marks are saved.
- Bulk release/hide and individual release/hide remain available. Learners only receive results where `status=Marked`, `resultVisible=true`, and a mark exists.
- Updated the learner classroom, learner results, tutor marking, and tutor submissions pages to send the existing JWT token.

### Lesson management
- Creating a lesson now requires an authenticated tutor/owner and checks classroom ownership.
- Adding/updating a recording and deleting a lesson now require an authenticated tutor/owner and verify lesson ownership.
- Recording URLs are validated as HTTP(S) URLs before saving.
- Tutor classroom write requests now send the tutor JWT.

## Important limitations / next engineering work
- This phase does not replace Jitsi with BigBlueButton. The current lesson experience still uses Jitsi embedded in TutorHub. A native-feeling BigBlueButton deployment needs a provisioned BBB server, shared secret, HTTPS domain, TURN configuration, and production deployment configuration. No fake recording or conferencing controls have been added.
- YouTube recording is currently a tutor-supplied URL, not an OAuth upload integration. A real upload workflow requires YouTube Data API credentials, channel authorization, consent and privacy handling.
- Document assignment/submission endpoints are separate from the standard assignment endpoints and still need the same ownership/authentication review.
- Assignment creation/list routes also need a complete authorization pass. This phase specifically hardens submission/marking/results and lesson writes without attempting a risky blanket change to all legacy endpoints.
- Frontend production build could not be completed in this environment because `npm ci` timed out. Backend JavaScript syntax checks passed; no live MongoDB or production API test was possible.
