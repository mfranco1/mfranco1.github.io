import { globSync, readFileSync } from "node:fs";
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { findCopyViolations, findPrivateDetails } from "../content-rules";

const paths = globSync("**/*.html", { cwd: "dist" }).map(
  (file) => "/" + file.replace(/(index)?\.html$/, ""),
);

const visibleText = (page: Page) => page.locator("body").innerText();

test("both pages are built", () => {
  expect(paths).toEqual(expect.arrayContaining(["/", "/resume"]));
});

test("built files contain no private details", () => {
  const violations = globSync(
    "dist/**/*.{html,js,css,json,xml,txt,svg}",
  ).flatMap((file) =>
    // Font unicode ranges look like phone numbers.
    findPrivateDetails(
      readFileSync(file, "utf8").replace(/unicode-range:[^;}]*/g, ""),
    ).map((match) => `${file}: ${match}`),
  );
  expect(violations).toEqual([]);
});

for (const path of paths) {
  test.describe(path, () => {
    test("copy follows the rules", async ({ page }) => {
      await page.goto(path);
      const copy = await page.evaluate(() => {
        const attributes = ["alt", "aria-label", "title", "placeholder"];
        const text: (string | null | undefined)[] = [
          document.title,
          document.querySelector<HTMLMetaElement>("meta[name=description]")
            ?.content,
        ];
        for (const element of document.body.querySelectorAll("*")) {
          text.push(...attributes.map((name) => element.getAttribute(name)));
        }
        const body = document.body.cloneNode(true) as HTMLElement;
        body.querySelectorAll("script, style").forEach((node) => node.remove());
        return [...text, body.textContent].filter(Boolean).join("\n");
      });
      expect(findCopyViolations(copy)).toEqual([]);
    });

    test("internal links resolve and the console is clean", async ({
      page,
      request,
      baseURL,
    }) => {
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("console", (message) => {
        if (message.type() === "error") errors.push(message.text());
      });
      await page.goto(path, { waitUntil: "networkidle" });

      const links = await page
        .locator("a[href]")
        .evaluateAll((anchors) =>
          anchors.map((anchor) => (anchor as HTMLAnchorElement).href),
        );
      for (const link of new Set(links)) {
        const url = new URL(link);
        if (url.origin !== baseURL) continue;
        const response = await request.get(link);
        expect(response.status(), link).toBe(200);
        if (url.hash) {
          await page.goto(link);
          const id = decodeURIComponent(url.hash.slice(1));
          await expect(page.locator(`[id="${id}"]`), link).toHaveCount(1);
        }
      }
      expect(errors).toEqual([]);
    });

    test("has no serious accessibility violations", async ({ page }) => {
      await page.goto(path);
      const { violations } = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      const serious = violations
        .filter(({ impact }) => impact === "serious" || impact === "critical")
        .map(({ id, nodes }) => `${id}: ${nodes.map((n) => n.html).join(" ")}`);
      expect(serious).toEqual([]);
    });

    for (const width of [375, 768, 1280, 1920]) {
      test(`does not scroll sideways at ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(path);
        const scrollWidth = await page.evaluate(
          () => document.documentElement.scrollWidth,
        );
        expect(scrollWidth).toBeLessThanOrEqual(width);
      });
    }
  });
}

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("home is readable", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Resume", exact: true }),
    ).toBeVisible();
    for (const name of ["Clinsight", "ResQ Dispatch", "Meducation"]) {
      await expect(page.getByRole("heading", { name })).toBeVisible();
    }
  });

  test("resume is complete", async ({ page, browser, baseURL }) => {
    await page.goto("/resume");
    const scripted = await browser.newPage({
      baseURL,
      javaScriptEnabled: true,
    });
    await scripted.goto("/resume", { waitUntil: "networkidle" });
    expect(await visibleText(page)).toBe(await visibleText(scripted));
    await scripted.close();
  });
});
