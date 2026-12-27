import { z } from "astro/zod";

const text = z.string().trim().min(1);
const month = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, "Use YYYY-MM");

const period = z
  .strictObject({ start: month, end: z.union([month, z.literal("present")]) })
  // "present" sorts after any YYYY-MM string.
  .refine(({ start, end }) => start <= end, "End is before start");

export const profileSchema = z.strictObject({
  name: text,
  credential: text,
  title: text,
  summary: text,
  intro: text,
  availability: text,
  email: z.email(),
  links: z.array(z.strictObject({ label: text, url: z.url() })).min(1),
});

export const positionsSchema = z
  .array(
    z.strictObject({
      role: text.optional(),
      organization: text,
      location: text.optional(),
      period,
      url: z.url().optional(),
      highlights: z.array(text).min(1),
      stack: z.array(text).optional(),
    }),
  )
  .min(1);

const project = z.strictObject({
  name: text,
  role: text,
  organization: text.optional(),
  period,
  summary: text,
  highlights: z.array(text),
  stack: z.array(text),
});

export const projectsSchema = z.array(project).min(1);

export const featuredWorkSchema = z
  .array(project.extend({ url: z.url().optional() }))
  .min(1);

export const educationSchema = z
  .array(
    z.strictObject({
      degree: text,
      honors: text.optional(),
      school: text,
      period,
    }),
  )
  .min(1);

export const skillsSchema = z
  .array(z.strictObject({ label: text, items: z.array(text).min(1) }))
  .min(1);

export type Period = z.infer<typeof period>;
