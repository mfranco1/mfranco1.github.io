import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { findCopyViolations, findPrivateDetails } from "../content-rules";

// Samples are assembled at run time because the repository scan below reads this file too.
test.each([
  ["+63", "917", "555", "0100"].join(" "),
  ["0917", "555", "0100"].join(""),
  ["(02)", "8555", "0100"].join(" "),
  ["202", "555", "0100"].join("-"),
  ["tel", "5550100"].join(":"),
  ["12", "Sample", "Street"].join(" "),
  ["Brgy.", "Sample"].join(" "),
  ["someone", "example.com"].join("@"),
])("flags private detail: %s", (text) => {
  expect(findPrivateDetails(`Contact: ${text}`)).not.toEqual([]);
});

test.each([
  "mcfranco16@gmail.com",
  "https://www.linkedin.com/in/marcelino-franco-54b82611a/",
  "2019-01-02 to 2023-11-30",
  "2019 - 2023, 24,000 questions",
])("allows %s", (text) => {
  expect(findPrivateDetails(text)).toEqual([]);
});

test.each([
  "One thing \u2014 another",
  "Hello!",
  "Launch \u{1F680}",
  "A seamless flow",
  "Leveraging data",
  "Dive into the details",
  "It’s important to note this",
  "Whether you're new or old",
  "Not just fast but simple",
])("flags copy: %s", (text) => {
  expect(findCopyViolations(text)).not.toEqual([]);
});

test("allows plain copy", () => {
  expect(
    findCopyViolations("Built the API, the queue, and the admin tools."),
  ).toEqual([]);
});

test("repository text files contain no private details", () => {
  const files = execFileSync(
    "git",
    ["ls-files", "-z", "--cached", "--others", "--exclude-standard"],
    { encoding: "utf8" },
  )
    .split("\0")
    .filter((file) => file && file !== "package-lock.json" && existsSync(file));
  const violations = files.flatMap((file) => {
    const text = readFileSync(file, "utf8");
    if (text.includes("\0")) return []; // binary
    return findPrivateDetails(text).map((match) => `${file}: ${match}`);
  });
  expect(violations).toEqual([]);
});
