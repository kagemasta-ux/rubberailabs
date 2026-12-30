<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Single-page static company site (migrated from Bolt): all content lives in `src/routes/index.tsx`. Why: the site is one page.
- Brand colors are the `cream/sand/ink/forest/mint/sage` tokens in `src/styles.css`; use those utilities, not hex values. Why: one place to change the palette.
- Images the site shows are committed in the repo (`src/assets`, `public`) and imported directly, not referenced through `.asset.json` CDN pointers. Why: the site is also deployed from GitHub to outside hosting, where `/__l5e/` asset URLs do not exist.
- The contact form is the one backend feature: the dialog posts JSON to the public server route `/api/public/contact` (CORS open), which calls `saveContact` (`src/lib/contact.server.ts`) to store the submission in `contact_submissions` on Lovable Cloud, then email the owner. Why: a submission must survive a failed email, and the GitHub-deployed copy has no server, so off Lovable hosting the dialog posts to the published Lovable app (`src/lib/contact-endpoint.ts`); the Lovable app must stay published for that copy's form to work.
