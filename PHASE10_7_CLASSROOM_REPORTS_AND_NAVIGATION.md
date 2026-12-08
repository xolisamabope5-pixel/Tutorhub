# TutorHub Phase 10.7 – Classroom Reports and Tutor Navigation

## Included

- Added a Reports tab to the shared tutor classroom workspace. It is available to independent private tutors and tuition-centre owners when they open a class.
- Added a protected classroom report endpoint: `GET /api/reports/class/:classId`. It returns per-assignment averages for online and document assignments, marked/submitted counts, learner count, and a class average.
- The endpoint checks classroom access: the independent tutor must own the class; a centre owner can view classes belonging to their centre; admins can view reports.
- The classroom report panel displays the average percentage and average mark for each assignment, plus a percentage bar graph. Only marked submissions are included in averages.
- Fixed the classroom header Back button and bottom Back button so they return to the correct workspace overview: `/tutor-dashboard` for tutors and `/owner-dashboard` for tuition-centre owners.
- Extended the shared BackButton component with an explicit `to` destination option.

## Existing classroom teaching tools

The same `TutorClassroom` component is used for independent tutor classes and tuition-centre owner classes. Its existing Announcements, Materials, Assignments, Submissions, Results, Lessons and People sections remain in place; Reports is added to that same workspace.

## Validation

- Backend route syntax checked with `node --check`.
- Frontend JavaScript/JSX syntax checked using the globally installed TypeScript transpiler.
- This package has not been tested against a live MongoDB database, browser session, production build, actual uploaded submissions, or live VPS. Those runtime tests remain necessary.
