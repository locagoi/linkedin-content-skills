---
name: schedule-post
description: "Put an approved draft on a slot through an approval card the account owner clicks. Never publishes on its own. Use when a draft is final."
---
# Schedule a post

## First: brain-read
Before anything else read `brain/company/` (positioning, ICP, personas, messaging), `brain/company/voice.md` (your voice profile, see [`voice-profile`](../voice-profile/SKILL.md)), `brain/company/evidence.md` (the numbers and stories you may use, each with a source) and learnings tagged `linkedin`. Never invent what is not written there.

## Steps
1. **Read the draft back** with `linkedin_post_draft_get`: text, image, status. Only what the read back shows counts.
2. **Final checks:** [`writing-rules`](../writing-rules/SKILL.md) on the text; the graphic rendered with no findings; no dash as punctuation; the comment keyword placed as set in `KEYWORD_PLACEMENT` (`brain/company/kpis.md`: `image` or `text`, your choice).
3. **Pick a slot** from your weekly grid in `brain/company/kpis.md` (`POST_SLOTS`): the next open one, at least `MIN_LEAD_TIME_HOURS` ahead.
4. **Request approval** with `linkedin_post_schedule` for that draft and slot. The owner sees the card and clicks. Silence is not a yes.
5. **Read back** the scheduled state. Report "scheduled for <slot>" only after the read back shows it; otherwise report "waiting for approval".

## What never happens
Publishing directly, publishing without a click, or rescheduling an approved post without a new approval.

## Tools
- **GTM GOAT MCP** ([sign up](https://app.cegtec.net/register?utm_source=github&utm_medium=repo&utm_campaign=linkedin-content-skills)): post drafts (`linkedin_post_draft_create`, `linkedin_post_draft_update`, `linkedin_post_draft_get`), scheduling through an approval card the account owner clicks (`linkedin_post_schedule`), post analytics (`linkedin_posts_list`), comments under your own posts (`linkedin_own_post_comments_open`, `queue_linkedin_comment_reply`), posts on a topic (`linkedin_posts_search`). Use `find_tools` when a tool is not listed. Nothing is published without the owner's click.
- **Research Agent MCP** ([sign up](https://research-agent.net/?utm_source=github&utm_medium=repo&utm_campaign=linkedin-content-skills)): background on a company or a public topic (`research`, `enrich_company`). Paid calls name their price first; confirm before you run them.

## Store the result (brain-write)
Last step, always. Write draft id, slot and approval state to `brain/learnings/` as a new dated entry with `source` in the front matter (post link, analytics export, approval card). Never delete an old entry; mark it `superseded`. Statements without a source go to `brain/inbox/`. If your project has no `brain/` yet, create the folders from the [gtm-agent-team brain template](https://github.com/locagoi/gtm-agent-team/tree/main/brain). Report one line: `Stored: <path> (source: <source>)`.
