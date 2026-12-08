# TutorHub Upgrade – Phase 3: Provider-scoped applications

## Implemented in this phase

- Added `/api/provider-workspace/dashboard`, requiring a valid owner JWT.
- The dashboard endpoint resolves the authenticated owner account and its Program record on the server, then returns only that provider's tutors and learners.
- Added `/api/provider-workspace/learners/:id/status` for provider-side application decisions.
- Approval/rejection is restricted to pending applications whose `programId` matches the authenticated provider's Program. A provider cannot review another provider's learner by changing an ID in the request.
- Approving an application creates the first payment record if one does not already exist, preserving the existing first-payment behavior.
- Updated the owner dashboard to load its data from the authenticated provider-scoped endpoint and to send a token when approving or rejecting applications.
- Added a Reject Application action alongside Approve.
- The same workspace path supports both tuition-centre owners and independent private tutors because both are represented by an owner account linked to a Program; provider type remains available in the response.

## Deployment

Deploy the backend and frontend together. Existing owners must sign in again if their browser session does not have a JWT token. Keep `JWT_SECRET` and `MONGO_URI` configured on the server. No credentials or `.env` files are included.

## Important remaining work

- The older unprotected learner and program endpoints still exist for legacy compatibility. They should be migrated route-by-route before treating the entire API as secure.
- The owner dashboard still contains older actions for blocking/unblocking accounts and payment/settings workflows; these need the same server-side provider ownership checks in a later phase.
- Super Admin provider review/payment verification needs a complete audit trail and must be tested against staging data.
- This phase has not been tested against a live MongoDB instance or deployed Render environment.
