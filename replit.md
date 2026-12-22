# 125 Detailing

The Node 24 pnpm workspace uses the existing Replit application router. See README.md for Git, local startup, publishing and verification.

- The web artifact lives in `artifacts/125detailing`. Run `pnpm dev` for the web preview and `pnpm run check` for a production web build and tests.
- Replit serves `artifacts/125detailing/dist/public` at `/`. The studio and service pages share browser JavaScript and WebGL 2. Real-time rendering has a video and image fallback.
- Preserve the pricing calculator and the call and SMS links to Josh Simon. The website has no form submission or scheduling backend.
- The original API health endpoint at `/api/healthz` runs independently. The empty database schema is unused. No automatic database changes run on merge.
- The design sandbox is development-only. Use `pnpm run build` to check the whole workspace.
