# TutorHub assignment performance update

## What changed

- Added `GET /api/submissions/analytics/assignment/:assignmentId`.
- The assignment submissions screen now shows class size, submitted count, awaiting marking, not submitted, average mark, and class average percentage.
- Each question displays its average mark, average percentage, number of marked responses, and full-mark count.
- Questions are flagged **Needs attention** when their average is below 60% of the available marks.
- Learner rows show each learner's mark and percentage, with a direct action to mark or review the submission.
- The marking screen now allows partial marks (0 to the question's maximum, in 0.5 increments).
- The backend validates each question mark against that question's maximum and calculates the total itself. It no longer trusts a total mark supplied by the browser.

## How the averages are calculated

- Assignment average: average total mark across submissions whose status is `Marked`.
- Class average percentage: assignment average divided by the sum of question marks, multiplied by 100.
- Question average: average awarded mark for that question across marked submissions that contain a mark for it.
- A question is flagged when its average percentage is below 60%.
- Not submitted: learners listed in the class roster minus submissions received for the assignment.

Unmarked submissions are excluded from averages so that incomplete marking does not distort the results.

## Manual verification after deployment

1. Create an assignment with at least three questions and different maximum marks.
2. Submit answers from at least three learner accounts.
3. Open the assignment's submissions page from the tutor classroom.
4. Confirm class size, submission counts and pending marking are correct.
5. Mark each submission, including at least one partial mark.
6. Confirm the average mark and percentage update after refreshing the submissions page.
7. Confirm a question with a class average below 60% is flagged for attention.
8. Confirm a question with an average at or above 60% is not flagged.
9. Confirm the learner table shows each learner's mark and percentage and opens the correct submission.
10. Try entering a mark above a question's maximum through the API or browser tools; the backend should reject it.

## Verification performed in this update

- Node syntax check passed for the updated submission routes.
- JSX transpilation check passed for the updated tutor submissions and marking screens.
- Full Vite production build could not be run in this environment because `npm ci` did not finish and the Vite executable was unavailable. Complete live verification still requires the deployed API, database, and learner/tutor accounts.
