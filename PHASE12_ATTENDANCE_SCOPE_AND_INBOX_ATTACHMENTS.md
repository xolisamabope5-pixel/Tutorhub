# TutorHub Phase 12 — Attendance Scope & Inbox Attachments

## Attendance access
- Removed Attendance from the Super Admin navigation and dashboard menu.
- Attendance is available to centre tutors, independent private tutors, and tuition-centre owners.
- Tutors see attendance only for classes assigned to them.
- A tuition-centre owner sees attendance only for classes the owner personally teaches; the owner no longer receives an aggregated attendance view for every staff member.
- Owner-level attendance reporting is limited to the owner’s own taught classes. A tutor can generate their own class report and send it to the owner through Inbox.
- Backend access checks enforce the same restrictions; hiding the menu alone is not the security control.

## Inbox attachments
- Tutors can now select the tuition-centre owner as an Inbox contact, allowing staff to send their reports directly.
- Added image and document attachment support: JPG, JPEG, PNG, GIF, WEBP, PDF, DOC, DOCX, XLS, XLSX, PPT, PPTX, TXT, CSV and ZIP.
- Maximum attachment size is 12 MB.
- Images preview inside the conversation; attachments have download links.
- New uploads use the existing Cloudinary account in the `tutorhub/inbox` folder so they are not dependent on ephemeral local server storage.
- Existing text-only messages remain compatible. Older local-upload attachment URLs remain unchanged.

## Validation and limitations
- Backend JavaScript syntax checks passed.
- Frontend JSX syntax transpilation and ZIP integrity are checked before delivery.
- Live MongoDB, Cloudinary upload, browser UI, and production deployment have not been tested in this environment.
- This phase does not complete LiveKit integration. Attendance join/leave events are still not automatically driven by LiveKit until the LiveKit classroom connection is implemented and tested.
