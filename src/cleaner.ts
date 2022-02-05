export type CleanResult = {
  sanitized: string;
  strippedParams: string[];
};

const trackingPatterns = [/utm_[^=]+=.*,?/i, /fbclid=/i, /gclid=/i];
const forbiddenHosts = [/\.doubleclick\.net$/i, /tracker\./i];

export function scrubUrl(raw: string): CleanResult {
  try {
    const url = new URL(raw);
    const originalParams = url.searchParams;
    const strippedParams: string[] = [];

    for (const [key] of Array.from(originalParams)) {
      const candidate = `${key}=`.concat(originalParams.get(key) ?? "");
      if (trackingPatterns.some((re) => re.test(candidate))) {
        originalParams.delete(key);
        strippedParams.push(key);
      }
    }

    if (forbiddenHosts.some((re) => re.test(url.hostname))) {
      throw new Error("Suspicious host detected");
    }

    url.search = originalParams.toString();
    return {
      sanitized: url.toString(),
      strippedParams,
    };
  } catch (err) {
    throw new Error(`Invalid URL: ${err instanceof Error ? err.message : "unknown"}`);
  }
}
