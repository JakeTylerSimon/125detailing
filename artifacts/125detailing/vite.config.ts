import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";

const port = Number(process.env.PORT || 24839);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("Invalid PORT for 125 Detailing");
}

// Replit routes the web artifact to / and keeps /api on the separate API service.
const server = {
  host: "0.0.0.0",
  port,
  strictPort: true,
  allowedHosts: [
    ".replit.dev", ".replit.app", "125detailing.com", "www.125detailing.com",
    ...(process.env.REPLIT_DOMAINS || "").split(",").map(x => x.trim()).filter(Boolean)
  ]
};

export default defineConfig({
  root: fileURLToPath(new URL(".", import.meta.url)),
  base: "/",
  server,
  preview: server,
  build: { outDir: "dist/public", emptyOutDir: true, target: "es2020" }
});
