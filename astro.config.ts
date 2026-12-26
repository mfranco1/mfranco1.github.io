import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://mfranco1.github.io",
  // GitHub Pages serves resume.html at /resume without a redirect.
  build: { format: "file" },
  trailingSlash: "never",
});
