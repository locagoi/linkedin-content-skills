# Contributing

This repo is a clone and adapt template. Everything in it must work for any company.

- **No organisation specific values.** No real company, customer or person names, no prices or packages, no own metrics or thresholds, no IDs, mailboxes, domains, prompts, local paths or hosts. Thresholds are placeholders (`MIN_POSTS_PER_ARM`, `MAX_LINE_CHARS`, ...) that the user sets in `brain/company/kpis.md`.
- **Examples are invented and marked.** Use "Acme" (an invented company) and say it is an example.
- **Rules carry evidence.** A learned rule names the kind of measurement behind it; never a real post, customer or number of yours.
- **Design engine:** `node --test design/test/checks.test.mjs` must pass; render the example once before a pull request that touches `design/`.
- **Before every pull request** run the structural guard:

  ```bash
  node scripts/check-generic.mjs --history
  node scripts/check-generic.test.mjs
  ```

  Exit 1 means do not push. The guard knows only structural patterns (email addresses, key shapes, home paths, UUIDs, live URLs). It deliberately carries no list of names: a list of the names you protect would publish them.
- **Writing style:** English, short sentences, no dashes as punctuation.
