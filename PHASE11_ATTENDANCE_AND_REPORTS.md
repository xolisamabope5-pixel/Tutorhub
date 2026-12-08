# TutorHub Phase 11 – Attendance and reporting foundation

## Included
- New MongoDB `AttendanceSession` model with per-learner connection periods, total attended seconds, status and manual correction fields.
- Authenticated attendance API for providers to create/end sessions and view their own sessions.
- Learner join/leave endpoints validate that the learner is enrolled in the selected class.
- Default attendance threshold is 75% of scheduled lesson duration; providers can set a different threshold per session.
- Attendance workspace linked from Super Admin, Tuition Centre Owner and Tutor/Centre Tutor dashboards. No learner-dashboard attendance link is added.
- Owner Reports now includes completed-session learner attendance summaries and CSV export alongside the existing marks/assignment reports.
- Fixed the document-assignment submit request to send the existing learner Bearer token.

## Important integration status
This phase provides the authenticated attendance data model and API. LiveKit is **not yet deployed or connected** in this ZIP, so successful LiveKit join/leave events are not yet automatically calling the attendance endpoints. The attendance endpoints are ready for that connection, but do not treat automatic live attendance as operational until the LiveKit client/server integration and event handling are implemented and tested.

No server-side recording storage is introduced. The agreed recording direction remains local device recording followed by a YouTube link entered into TutorHub.
