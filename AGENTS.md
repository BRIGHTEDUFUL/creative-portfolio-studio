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
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.

<!-- LOVABLE:END -->

## Portfolio presentation

- Keep professional engagements and professional training grouped separately using the experience `kind` field, so concise role titles do not imply training was employment.
- Use a shared content width and in-page section anchors with a fixed-header scroll offset, so navigation reveals full section headings across screen sizes.
- Portfolio icons use the shared SSR-safe Phosphor export module; project schematics live in SecurityGraphic so their visual language remains consistent without implying real system screenshots.
- Sketch filters use unique per-instance IDs and user-space bounds so repeated drawings and zero-height or zero-width chart strokes render reliably.
- Project interface studies keep labels and data marks unfiltered, reserving sketch distortion for drafting accents so small-screen details remain crisp.
- Keep the dedicated contact experience at /contact using ContactPage and shared profile details, so contact links and portfolio facts stay consistent.
- Define hero entrance animations in the shared stylesheet and disable them under prefers-reduced-motion, so the cinematic composition remains accessible without motion.
- Theme lives in semantic tokens (html[data-theme=light] overrides dark :root); the hero opts out via .cinematic-dark, so new sections must use tokens, not fixed colours.
- Wrap routed content in MotionConfig with reducedMotion="user" and suppress CSS interaction transforms under reduced motion, so accessibility preferences also govern scroll and touch effects.
- Visitor-facing photos and the downloadable CV live as tracked real files under public/assets/images and public/assets/documents; shared ASSETS paths keep clones and self-hosted builds independent of platform storage.
- Generate the ATS-readable CV from exported portfolio data with scripts/generate-cv.py; separate training from employment and omit confidential internship details to avoid inventing career claims.
