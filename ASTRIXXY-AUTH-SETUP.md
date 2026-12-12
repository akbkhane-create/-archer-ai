# Supabase Auth setup

This Vite + React app now has email/password sign-in and sign-up, persistent browser sessions, automatic token refresh, auth-state loading, a protected dashboard boundary, and sign out.

## Environment
Copy `.env.example` to `.env.local` and set:
- `VITE_SUPABASE_URL=https://yrmeyvxliuphxzemritk.supabase.co`
- `VITE_SUPABASE_PUBLISHABLE_KEY` from Supabase Dashboard > Connect / API Keys.

Only the publishable key belongs in browser code. Never expose service-role or secret keys.

## Supabase Dashboard
In Authentication > URL Configuration, set the Site URL to the deployed frontend origin and add local/production origins to Redirect URLs.
In Authentication > Sign In / Providers, enable Email and choose whether email confirmation is required.

## Security
The route guard controls UI access only. Enable RLS and owner/role policies on every exposed data table. Do not use user-editable user_metadata for authorization; use trusted app_metadata or a server-side role table.

## Pending verification
Supabase MCP currently returns Permission Denied for project `yrmeyvxliuphxzemritk`. Provider settings, redirect URLs, RLS, and live sign-in have not yet been configured or tested. No existing data or workflows were changed.
