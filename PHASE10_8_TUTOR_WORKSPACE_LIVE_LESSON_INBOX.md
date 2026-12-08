# Phase 10.8 – Tutor workspace styling, live lesson styling and tutor inbox

## Changes
- Fixed Browse Classes: tuition-centre learners now receive all classes for their centre and grade; independent-tutor learners receive classes for their assigned tutor and grade. Grade matching tolerates labels such as `12` and `Grade 12`.
- Made the class `programId` optional (default `null`) so independent private tutors can create classes without a tuition-centre program.
- Restyled the tutor dashboard to match the navy/white TutorHub sidebar: welcome panel, headings, class cards, empty state, buttons, spacing and responsive layout.
- Added Inbox to the tutor sidebar. Centre tutors and independent tutors can reach the existing `/inbox` workspace from their navigation.
- Standardised the full-screen live lesson and recording viewer across tutor classrooms, centre-owner classrooms and learner Lessons. The shared viewer now uses the same navy TutorHub header, close control, responsive spacing and framed meeting/recording area.
- Kept the existing meeting URLs, iframe permissions, lesson data flow and messaging API unchanged.

## Validation
- TypeScript JSX transpilation/syntax checks passed for TutorDashboard, TutorClassroom, Classroom, learner Lessons, learner BrowseClasses and DashboardSidebar.
- `node --check` passed for `server/server.js`, `server/routes/classRoutes.js` and `server/models/Class.js`.
- No live MongoDB, browser interaction, Jitsi server or production deployment test was performed.
