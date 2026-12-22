# 125 Detailing

The Replit workspace for 125detailing.com. The website uses Vite, browser JavaScript, and WebGL 2. Replit serves the website as static files. The existing Node API serves its health check separately. No customer information is collected or submitted by the website. The pricing tool prepares a text in the visitor’s messaging app, where they choose whether to send it. Josh confirms both the price and the appointment.

## Project setup

The update is already applied here. The source repository uses a pnpm workspace. Run the following checks from the folder containing `pnpm-workspace.yaml` and `.replit`.

## Local checks

Use Node.js 24 and pnpm 10.30.3. If pnpm is unavailable, use `npx --yes pnpm@10.30.3` in place of `pnpm` below. Work from the root.

```sh
pnpm install --frozen-lockfile
pnpm run check
pnpm run build
pnpm run dev
```

Visit http://localhost:24839. A supplied `PORT` overrides the local default. Stop with Ctrl+C. Run `pnpm start` to preview the built web files locally. The Replit production web service serves the static build directly.

## GitHub and Replit

After reviewing the preview on a local branch, commit and push the update.

```sh
git status --short
git diff --cached --stat
git commit -m "Launch 125 Detailing 3D studio and interactive pricing"
git push -u origin detailing-3d
```

Merge into the branch used by the existing Replit project and sync the project. If the patch was applied directly in Replit, use the Replit Git panel for the commit. Check the Run preview before republishing from the existing project. Keep its application router and current custom domain.

| Existing service | Route | Local port | Production |
| --- | --- | --- | --- |
| 125 Detailing | `/` | 24839 | `pnpm --filter @workspace/125detailing run build` writes `artifacts/125detailing/dist/public` |
| API server | `/api` | 8080 | Existing startup health check at `/api/healthz` |
| Component sandbox | `/__mockup` | 8081 | Development only |

The existing `.replit` and `.replit-artifact/artifact.toml` files configure the services. Keep the workspace on pnpm. The website and API health endpoint need no new credentials, paid APIs or database. The post-merge script only installs the locked dependencies. Any future database changes should be managed separately.

## Before publishing

- Open `/` and rotate the car. Play the full 19-second wash, select Interior, test the comparison slider, and reset the view.
- Open `/pricing` directly. Choose Truck, 7-year ceramic coating, Two-step correction upgrade and Headlight restoration. The initial estimate should be $1,675. Preview the service, return to the estimate, and check that the booking dialog retains the selections.
- Verify Josh’s phone number, (951) 751-6962, and that the mobile line receives texts. Test call and text links on a real phone. The website never sends a message on its own.
- Open `/about` and `/contact` directly. Check the client photos, card flip, Instagram and review destinations.
- Check the public domain after republishing. The hosted private preview does not change the live domain.

## Editing

The web source lives in `artifacts/125detailing`.

- `index.html` and `src/style.css` hold the shared content and layout.
- `src/main.js` manages the six stages, the comparison slider, gallery, menu, and direct booking actions.
- `src/prices.js` holds packages, vehicle classes, add-on eligibility, and estimates. Update the tests alongside future price changes.
- `src/studio/` contains the camera track, renderer and shader sources. `public/media/` contains the geometry, the 36-angle fallback including the final hero view, six chapter stills, H.264 and VP9 tours, real work samples, fonts, and contact cards.
- `src/routes.js` and `scripts/pages.mjs` generate page metadata and the sitemap. The four URLs use the same interactive website. Visiting a specific page takes the visitor to its corresponding section.
- `test/site.test.mjs` runs against the generated build.

Preserve the model credit and license links in the footer for the adapted Ferrari 458 Italia by vicent091036, distributed via Three.js under CC BY 4.0. The Anton and Manrope license texts are included alongside the fonts.
