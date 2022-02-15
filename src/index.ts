import { scrubUrl } from "./cleaner";
import { describeAlias } from "./shortener";
import { saveAlias, listAliases } from "./storage";

export function draftAlias(rawUrl: string, note?: string) {
  const clean = scrubUrl(rawUrl);
  const alias = describeAlias(clean.sanitized, note);
  saveAlias(alias);
  return {
    short: alias.slug,
    details: alias,
    stripped: clean.strippedParams,
  };
}

export function listCurrentAliases() {
  return listAliases();
}

export function highlightPlan() {
  return listAliases()
    .map((alias) => `-${alias.slug}: ${alias.highlight ?? "no note"}`)
    .join("\n");
}
