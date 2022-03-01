# Usage Notes

1. Invoke `draftAlias(url[, note])` to get a sanitized slug paired with the canonical url.
2. Keep a journal of slugs by calling `listCurrentAliases()` and storing the results in your own YAML/CSV file.
3. When you need to rebuild metadata, rerun `highlightPlan()` and copy the generated outline into your tracking doc.

No server is required for these helpers since the focus is on portability and inspection.
