# TutorHub Upgrade – Phase 4: Super Admin provider management

## Implemented

- Added one Super Admin provider register for tuition centres and independent private tutors, using each provider's Program record and preserving support for older independent-tutor accounts without a Program.
- Added provider details to the register: provider type, business name, owner contact, location, subjects, learner/tutor counts, status, subscription status, and TutorHub payment-proof link.
- Added protected provider review actions: approve, reject, block, unblock, and verify payment.
- Approval requires an explicit confirmation that the admin inspected the payment proof, and a proof file must exist. The server enforces this; it is not only a frontend confirmation.
- Added `ProviderReview` audit records with admin, provider, action, payment-verification flag, note, previous/new status, and timestamp.
- Added a provider review-history API endpoint.
- Updated the Super Admin page with a unified provider applications and approvals panel.
- Hardened the older tuition-centre approval endpoint so it also requires proof verification and writes an audit record.
- Corrected the legacy private-tutor listing so private tutors attached to a `private-tutor` Program are not silently omitted.
- Added `Rejected` as a supported provider status in the relevant schemas.

## API

- `GET /api/admin/providers`
- `PATCH /api/admin/providers/:programId/review`
- `PATCH /api/admin/providers/legacy-:ownerId/review` for old independent accounts
- `GET /api/admin/providers/:programId/history`

All endpoints are behind the existing authenticated `admin` role middleware.

## Important limits / next work

- This phase does not yet implement a recurring subscription billing engine, automatic overdue detection, payment gateway reconciliation, or subscription renewal reminders.
- Payment verification is an explicit human confirmation after opening the uploaded proof; the system does not independently verify bank transactions.
- Existing older admin endpoints remain for compatibility and need a broader security/authorization audit.
- No live MongoDB or deployed Render test was possible in this environment. Frontend production build was not run because dependencies are not installed in the source workspace.
