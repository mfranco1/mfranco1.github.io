import { access } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";
import type { AstroIntegration } from "astro";
import { resumePdfPath } from "../data/profile";

/** Prints the built resume page to a PDF beside it. */
export const resumePdf = (): AstroIntegration => {
  let site: string;
  return {
    name: "resume-pdf",
    hooks: {
      "astro:config:done": ({ config }) => {
        if (!config.site) throw new Error("resume-pdf needs `site` to be set");
        site = config.site;
      },
      "astro:build:done": async ({ dir, logger }) => {
        const browser = await chromium.launch();
        try {
          const page = await browser.newPage();
          // Serving dist under the live origin makes relative links in the PDF absolute.
          await page.route("**/*", async (route) => {
            const { origin, pathname } = new URL(route.request().url());
            const file = new URL(`.${pathname}`, dir);
            if (origin !== new URL(site).origin) return route.abort();
            await access(file);
            await route.fulfill({ path: fileURLToPath(file) });
          });
          await page.goto(new URL("/resume.html", site).href, {
            waitUntil: "networkidle",
          });
          await page.evaluate(() => document.fonts.ready);
          await page.pdf({
            path: fileURLToPath(new URL(`.${resumePdfPath}`, dir)),
            preferCSSPageSize: true,
            tagged: true,
          });
          logger.info(`Created ${resumePdfPath}`);
        } finally {
          await browser.close();
        }
      },
    },
  };
};
