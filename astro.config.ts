import { defineConfig, fontProviders } from "astro/config";
import { resumePdf } from "./src/integrations/resume-pdf";

export default defineConfig({
  site: "https://mfranco1.github.io",
  // GitHub Pages serves resume.html at /resume without a redirect.
  build: { format: "file" },
  trailingSlash: "never",
  integrations: [resumePdf()],
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: "Hanken Grotesk",
      cssVariable: "--font-sans",
      weights: ["100 900"],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["Arial", "sans-serif"],
    },
  ],
});
