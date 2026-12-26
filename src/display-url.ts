export const displayUrl = (url: string) =>
  url.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "");
