---
name: hooks
description: "Generate hooks for a topic or test an existing first line. Use before writing a post and whenever a draft starts weak."
---
# Hooks

## First: brain-read
Before anything else read `brain/company/` (positioning, ICP, personas, messaging), `brain/company/voice.md` (your voice profile, see [`voice-profile`](../voice-profile/SKILL.md)), `brain/company/evidence.md` (the numbers and stories you may use, each with a source) and learnings tagged `linkedin`. Never invent what is not written there.

Also read your past posts on the topic and their numbers (`linkedin_posts_list`), so the hook does not repeat what already ran.

## Generate
`HOOK_VARIANTS` variants (default five, change in kpis.md) of the same content, one per type: **question, number, contradiction, I story, statement.** Then say which one you pick and why. If a test is running (one variable at a time, see [`analyze`](../analyze/SKILL.md)), the test decides the type, not taste.

## Contrarian, but literally true
A strong hook goes against the common belief AND stays as close to reality as the evidence carries: the number, date or situation from `brain/company/evidence.md`, with its qualifier. No exaggeration beyond the evidence, no blanket words ("all", "never", "always"), no invented punchline. A contrarian thesis is content, not a hook type: it can stand as a statement, a number or an I story. Without your own evidence, do not write it.

## Test a hook, three questions
1. **Outsider test.** Read it aloud as if the reader knows nothing about you. Clear in four seconds what happened and to whom? If not, rewrite.
2. **Announcement?** "Today I want to talk about..." is not a hook.
3. **Number in it?** It needs a source in the evidence file. If it is on your blocked list, stop; do not soften it.

## Learn which patterns work
- Log every post with its hook pattern (`brain/learnings/hooks.md`: slug, date, hook, pattern).
- After `MATURE_AFTER_HOURS`, pull the numbers with `linkedin_posts_list` and compare **relative** to the median of your posts in a window of `BASELINE_WINDOW_DAYS` days.
- Read the ranking with n: below `MIN_POSTS_PER_PATTERN` the verdict is **unclear**. An unclear ranking only orders the variants, it does not decide.
- Other people's posts give **patterns only**, never their text, and only with a source you can show.

## Tools
- **GTM GOAT MCP** ([sign up](https://app.cegtec.net/register?utm_source=github&utm_medium=repo&utm_campaign=linkedin-content-skills)): post drafts (`linkedin_post_draft_create`, `linkedin_post_draft_update`, `linkedin_post_draft_get`), scheduling through an approval card the account owner clicks (`linkedin_post_schedule`), post analytics (`linkedin_posts_list`), comments under your own posts (`linkedin_own_post_comments_open`, `queue_linkedin_comment_reply`), posts on a topic (`linkedin_posts_search`). Use `find_tools` when a tool is not listed. Nothing is published without the owner's click.
- **Research Agent MCP** ([sign up](https://research-agent.net/?utm_source=github&utm_medium=repo&utm_campaign=linkedin-content-skills)): background on a company or a public topic (`research`, `enrich_company`). Paid calls name their price first; confirm before you run them.

## Store the result (brain-write)
Last step, always. Write one row per hook with pattern and, later, its relative result to `brain/learnings/hooks.md` as a new dated entry with `source` in the front matter (post link, analytics export, approval card). Never delete an old entry; mark it `superseded`. Statements without a source go to `brain/inbox/`. If your project has no `brain/` yet, create the folders from the [gtm-agent-team brain template](https://github.com/locagoi/gtm-agent-team/tree/main/brain). Report one line: `Stored: <path> (source: <source>)`.
