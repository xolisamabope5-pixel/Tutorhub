# Phase 15 — Classroom layout correction (22 November 2026)

Corrected the Option A classroom layout after visual review of the user's screenshot:

- Meeting controls are compact, inline buttons in one bottom dock; they no longer stretch into full-width stacked rows.
- Board actions are compact inline controls and do not expand to full width.
- LiveKit media-publishing errors are shown as a small inline status beneath the connection label in the header, not as a full-width alert strip.
- The sidebar can scroll vertically so Features, People, and Class Chat remain reachable when the available height is limited.
- The main board remains the primary workspace.

This is a source/layout correction only. It does not resolve the reported LiveKit publishing timeout. Microphone and camera publishing must still be diagnosed in the browser and LiveKit connection lifecycle, and the frontend production build/runtime must be tested locally before deployment.
