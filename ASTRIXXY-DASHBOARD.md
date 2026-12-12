# ASTRIXXY AI Client Acquisition Dashboard

Safe, branch-isolated dashboard shell for the lead acquisition workspace.

- Target Supabase project ref: `yrmeyvxliuphxzemritk`
- n8n remains the automation engine.
- No database migrations, deletes, or workflow edits in this UI-only commit.
- Live KPI values are intentionally blank rather than fabricated.
- Supabase connector currently returns permission denied for the target project, blocking live schema discovery.
- No n8n connector actions are exposed in this workspace, so workflow status is labeled unverified/reported.

## Next integration
1. Restore authorized access to the target Supabase project.
2. Inspect CRM tables, RLS policies and Edge Functions read-only.
3. Connect with Supabase Auth and publishable key only.
4. Inspect n8n API/webhook access and add read-only workflow health/execution summaries.
5. Bind modules to real records; add guarded writes only after schema review.

Production database and existing n8n workflows remain untouched.
