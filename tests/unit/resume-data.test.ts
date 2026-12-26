import { expect, test } from "vitest";
import {
  positionsSchema,
  projectsSchema,
  skillsSchema,
} from "../../src/data/schema";

const position = {
  role: "Engineer",
  organization: "Example",
  location: "Manila",
  period: { start: "2020-01", end: "2021-01" },
  highlights: ["Built an API"],
};
const project = {
  name: "Example",
  role: "Engineer",
  period: { start: "2020-01", end: "present" },
  summary: "An example.",
  highlights: [],
  stack: [],
};

test("accepts valid resume data", () => {
  expect(() => positionsSchema.parse([position])).not.toThrow();
  expect(() => projectsSchema.parse([project])).not.toThrow();
});

test.each([
  ["a period that ends before it starts", { start: "2021-01", end: "2020-01" }],
  ["an impossible month", { start: "2020-13", end: "2021-01" }],
  ["a missing end", { start: "2020-01" }],
])("rejects %s", (_, period) => {
  expect(() => positionsSchema.parse([{ ...position, period }])).toThrow();
});

test("rejects blank text, bad links, unknown fields, and empty groups", () => {
  expect(() => positionsSchema.parse([{ ...position, role: " " }])).toThrow();
  expect(() =>
    positionsSchema.parse([{ ...position, url: "example" }]),
  ).toThrow();
  expect(() => projectsSchema.parse([{ ...project, stak: [] }])).toThrow();
  expect(() => skillsSchema.parse([{ label: "Strong", items: [] }])).toThrow();
});
