import { expect, test } from "@playwright/test";
import { extractLinks, extractText, getDocumentProxy } from "unpdf";
import { findCopyViolations, findPrivateDetails } from "../content-rules";

test("the resume PDF matches the page and follows the rules", async ({
  page,
}) => {
  await page.goto("/resume");
  const downloading = page.waitForEvent("download");
  await page.getByRole("link", { name: "Download PDF" }).click();
  const download = await downloading;
  const chunks: Buffer[] = [];
  for await (const chunk of await download.createReadStream()) {
    chunks.push(chunk as Buffer);
  }
  const pdf = await getDocumentProxy(new Uint8Array(Buffer.concat(chunks)));

  expect(pdf.numPages).toBeLessThanOrEqual(2);

  const { text } = await extractText(pdf, { mergePages: true });
  expect(findPrivateDetails(text)).toEqual([]);
  expect(findCopyViolations(text)).toEqual([]);

  // Line breaks and bullets differ between the two, but the order must not.
  const normalize = (value: string) => value.replace(/[\s•]/g, "");
  await page.emulateMedia({ media: "print" });
  expect(normalize(text)).toBe(
    normalize(await page.locator("body").innerText()),
  );

  const links = (await extractLinks(pdf)).links.flat();
  expect(links).toContain("mailto:mcfranco16@gmail.com");
  expect(links.filter((link) => link.includes("localhost"))).toEqual([]);
});
