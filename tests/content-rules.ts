const allowedEmails = ["mcfranco16@gmail.com"];

const phonePatterns = [
  /\btel:/gi,
  /\+\d[\d\s().-]{7,}\d/g,
  /\b0\d{2,3}[\s.-]?\d{3}[\s.-]?\d{4}\b/g,
  /\(0\d{1,2}\)\s?\d{3,4}[\s.-]?\d{4}\b/g,
  /(?<![\w-])\(?\d{3}\)?[\s.-]?\d{3}[\s.-]\d{4}\b/g,
];

const addressPatterns = [
  /\b\d+[A-Za-z]?,?\s+(?:[A-Z][\w.'-]*\s+){1,4}(?:Street|St|Avenue|Ave|Road|Rd|Boulevard|Blvd|Drive|Lane|Highway)\b/g,
  /\b(?:Barangay|Brgy\.?)\s+[A-Z0-9]\w*/g,
];

const emailPattern = /[\w.+-]+@[\w-]+(?:\.[\w-]+)*\.[a-z]{2,}\b/gi;

const copyPatterns = [
  /—/g,
  /!/g,
  /\p{Emoji_Presentation}|\uFE0F/gu,
  /\b(?:delv|seamless|robust|leverag|elevat|unlock)\w*/gi,
  /\bdiv(?:e|es|ing) into\b/gi,
  /\bit['’]s important to note\b/gi,
  /\bwhether you['’]re\b/gi,
  /\bnot just\b[^.]*\bbut\b/gi,
];

const matches = (text: string, patterns: RegExp[]) =>
  patterns.flatMap((pattern) => text.match(pattern) ?? []);

export const findPrivateDetails = (text: string) => [
  ...matches(text, [...phonePatterns, ...addressPatterns]),
  ...matches(text, [emailPattern]).filter(
    (email) => !allowedEmails.includes(email.toLowerCase()),
  ),
];

export const findCopyViolations = (text: string) => matches(text, copyPatterns);
