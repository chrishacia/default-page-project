# Agent instructions

This repo follows the studio External AI Playbook and skills in `chrishacia/studio-deploy`:

- Playbook: https://github.com/chrishacia/studio-deploy/blob/release/0.1.0/docs/EXTERNAL-AI-PLAYBOOK.md
- Skills: studio-git, studio-release, studio-deploy, studio-new-project, studio-secrets, studio-run-report, studio-3d-pipeline, studio-cast
  (https://github.com/chrishacia/studio-deploy/tree/release/0.1.0/agent-skills)

Keep this file and `CLAUDE.md` identical. Do not invent rules; if something is unclear, list it under Questions for Chris.

## Art, 3D and cast

Load `studio-3d-pipeline` for any 2.5D or 3D work. Load `studio-cast` whenever a character appears. Use `chrishacia/cast-assets` first for the locked base, sheets, bio, rig, models and approved role assets.

## This repo

- **Role:** React landing page for domains without their own site.
- **Release branch:** `release/agents-2026-12-05`.
- **Local run:** After installing the locked dependencies, run `npm start` and open `http://localhost:3000/` (README.md).
- **Deploy target:** Default landing page on Chris’s server. The repo does not document a hostname or deploy command.

<!-- Keep any existing repo-specific rules below this line. -->

## Questions for Chris

- Confirm the server target and deploy procedure.
