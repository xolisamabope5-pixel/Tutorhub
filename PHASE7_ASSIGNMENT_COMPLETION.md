# TutorHub Phase 7 – Assignment Workflow Hardening

## Completed in this update

- Protected standard assignment create, read, class-list and delete endpoints with JWT authentication and classroom/assignment ownership checks.
- Assignment creation takes the tutor identity from the verified JWT rather than trusting a client-supplied tutor ID.
- Learners can only view assignments for classrooms where they are enrolled; tutors can only manage their own classrooms/assignments (platform admins retain administrative access).
- Protected document assignment create/list/detail/delete endpoints. Document assignment creation also derives tutor identity from the verified JWT and checks classroom ownership.
- Protected document submission routes. Learners submit only for their own account and must be enrolled in the assignment classroom; tutors can only view/mark submissions belonging to their assignments.
- Document marks cannot exceed the assignment's maximum mark.
- Added `resultVisible` and `resultVisibleAt` to document submissions. Marking or resubmitting hides the result; tutors can release/hide results individually or in bulk. Learner submission lookup redacts marks, feedback and marked files until the tutor releases the result.
- Updated document assignment frontend requests to send the existing learner/tutor JWTs.

## Verification performed

- `node --check` passed for every non-backup JavaScript file under `server/`.
- ZIP archive integrity check passed.
- Frontend production build could not run: the local `node_modules` directory is incomplete and the Vite executable is missing. No live MongoDB or deployed API test was possible in this environment.

## Live classroom status

The project still contains the embedded Jitsi lesson flow. A true BigBlueButton integration cannot be made production-ready in this code-only package without a provisioned BBB server, HTTPS endpoint, shared secret, TURN configuration and deployment credentials. YouTube uploads likewise require OAuth/API credentials and channel authorization. The package deliberately does not fake those integrations.
