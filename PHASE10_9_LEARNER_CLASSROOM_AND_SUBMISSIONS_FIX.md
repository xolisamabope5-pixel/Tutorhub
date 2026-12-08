# TutorHub Phase 10.9 — Learner classroom content and submission tracking

## Fixes
- Learner classroom requests now send the learner JWT when loading class assignments, document assignments and lessons. These APIs require authentication and enrolment checks; missing authorization headers previously caused classroom content requests to fail.
- Learner classrooms now load and display document assignments alongside standard assignments. Learning materials open through TutorHub's in-app resource viewer.
- Joining a class now takes the learner to My Classes. My Classes uses the learner-scoped browse endpoint and filters to classes the learner has actually joined, supporting both centre and independent-tutor learners.
- Standard assignment analytics now include the classroom roster and an explicit outstanding learner list. Tutor submissions show expected submissions, submitted and outstanding counts, plus each learner who has not submitted.
- Empty standard-assignment submissions show “No submission yet” instead of implying an assignment is missing.
- Document assignments previously linked to the standard assignment analytics/marking page, which queried the wrong MongoDB model and returned “Assignment not found”. They now open a dedicated document-submission workspace with expected/submitted/outstanding counts, submitted files, marking, and individual/bulk result release.

## Validation
- TypeScript JSX transpilation syntax checks passed for all modified React files.
- Node syntax checks passed for the modified backend routes and server entry point.
- A full Vite production build and live MongoDB/browser workflow test were not run in this environment.
