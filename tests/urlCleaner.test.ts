import { scrubUrl } from "../src/cleaner";
import assert from "node:assert";

const sample = "https://example.com/page?utm_source=foo&utm_medium=bar&fbclid=123";
const cleaned = scrubUrl(sample);
assert(cleaned.sanitized.includes("utm_source") === false);
assert(cleaned.strippedParams.includes("utm_source"));
assert(cleaned.strippedParams.includes("fbclid"));
