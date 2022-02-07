import { createHash } from "crypto";

export type AliasRecord = {
  slug: string;
  canonicalUrl: string;
  createdAt: string;
  highlight?: string;
};

export function makeSlug(url: string, seed = "lantern") {
  const hash = createHash("sha256");
  hash.update(`${seed}::${url}`);
  return hash.digest("base64url").slice(0, 7);
}

export function describeAlias(url: string, note?: string): AliasRecord {
  return {
    slug: makeSlug(url),
    canonicalUrl: url,
    createdAt: new Date().toISOString(),
    highlight: note,
  };
}
