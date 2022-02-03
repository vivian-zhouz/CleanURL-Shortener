# LanternLink Guard

LanternLink Guard is a personal hobby project that keeps shortcuts short, tracker-free, and conscious of privacy leaks. It focuses on delaying URL shortening until the user explicitly sanitizes suspicious query strings, so every link feels deliberate.

## Philosophy
- stay simple: avoid heavyweight services, favor small modules that can be maintained solo.
- preserve transparency: store metadata alongside a suggestion for how to share.
- treat each alias as a living note, not a disposable slug.

## Core Capabilities
1. **Clean URL drafting** – filter tracking parameters and evaluate unusual path revisions.
2. **Deterministic short-code generation** – ensure predictable aliases for frequently reused URLs.
3. **Human-friendly metadata** – every alias carries a small note about when it was created and why.

The remaining work will expand the CLI helpers, the sanitizer, and the data schema gradually.
