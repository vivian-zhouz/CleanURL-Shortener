import { listAliases } from "./storage";

export function auditLog() {
  return listAliases()
    .map((alias) => `${alias.slug} -> ${alias.canonicalUrl} @ ${alias.createdAt}`)
    .join("\n");
}

export function reportCapacity(limit: number) {
  const current = listAliases().length;
  return `${current}/${limit} aliases captured`;
}
