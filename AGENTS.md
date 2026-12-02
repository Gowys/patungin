<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
## Architecture and conventions
- Routes and root layout: src/app (Next.js App Router); consult installed docs in node_modules/next/dist/docs/app before changing them.
- Reusable UI: src/components. Pure money rules: src/lib/finance. Keep exact integer Rupiah values, validate safe integers, and document remainder allocation.
- The current first milestone is a local guest experience using browser localStorage. Do not imply cloud sync, AI scanning, itemized splits, or complete offline support is available.
- Product copy is casual Indonesian; source code and technical documentation are English. Use accessible names, focus indicators and status roles. Respect reduced motion.
- Use original SVG work and avoid copying meme/anime artwork. Do not commit or deploy without explicit authorization.
