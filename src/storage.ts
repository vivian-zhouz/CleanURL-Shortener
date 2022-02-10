import { AliasRecord } from "./shortener";

const memoryStore: Record<string, AliasRecord> = {};

export function saveAlias(record: AliasRecord) {
  memoryStore[record.slug] = record;
}

export function findAlias(slug: string) {
  return memoryStore[slug];
}

export function listAliases() {
  return Object.values(memoryStore);
}
