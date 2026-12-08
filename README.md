# TutorHub — Full Project Source

TutorHub is a React/Vite frontend with a Node.js/Express backend and MongoDB data layer.

## Project structure
- `client/` — complete frontend source, pages, components, styles and public assets.
- `server/` — complete backend source, models, middleware and API routes.
- `PHASE10_3_FULL_WORKSPACE_UPDATE.md` — notes for the latest full-project update.

## Setup
Install dependencies separately in `client/` and `server/` using the package manifests and lockfiles. Configure the environment variables using the example files and your existing deployment settings. Start the backend and frontend using the commands already used by your deployment.

## Important
This source package excludes secrets, local environment files, `node_modules`, uploads, database files and generated build output. Preserve your current `.env`, `client/.env.local`, uploaded files and MongoDB database when replacing your project files. Never run the platform reset script as part of this update.

See `PHASE10_3_FULL_WORKSPACE_UPDATE.md` for scope and validation notes.
