---
name: analyze
description: "What drives reach, engagement and conversations, and which single test follows from it. Weekly, or when someone asks how LinkedIn is going."
---
# Measure and learn

## First: brain-read
Before anything else read `brain/company/` (positioning, ICP, personas, messaging), `brain/company/voice.md` (your voice profile, see [`voice-profile`](../voice-profile/SKILL.md)), `brain/company/evidence.md` (the numbers and stories you may use, each with a source) and learnings tagged `linkedin`. Never invent what is not written there.

Feeds [`loops/linkedin.md`](../../loops/linkedin.md).

**Main KPI:** conversations and leads from posts. **Efficiency:** leads per post. Reach and reactions are inputs, not the goal.

## Steps
1. **Snapshot** every post with `linkedin_posts_list`: impressions, reactions, comments, reposts, date. Without the tool, ask the owner to paste them. Store the raw values; the verdict comes later.
2. **Conversations from posts:** count DMs, comment threads that turned into a talk, and leads that name a post as the source (your CRM's source field). Without attribution the effect is **unclear**, say so.
3. **Three rules, or the analysis lies:**
   - **Relative, not raw.** Compare each post to the median of your posts within `BASELINE_WINDOW_DAYS` days around it. Raw, older posts always win when reach shifts, and the lesson becomes "it used to be better" instead of "this feature carries".
   - **Outliers out.** Post types that run far ahead for reasons unrelated to content (job posts, announcements) are excluded, or every week the lesson is "post more of those".
   - **n on both sides.** A feature with many posts on top and one at the bottom looks like a driver and is a sample of one.
4. **One test, one variable.** An arm wins only if relative performance AND absolute interactions point the same way and each arm has at least `MIN_POSTS_PER_ARM` mature posts. Less: **unclear**, extend.
5. **A falling engagement rate is not a flop signal** when reach rises and absolute interactions hold. That is a division effect.
6. **At most `MAX_PROPOSALS` proposals** (default three, change in kpis.md) for the owner: stop, scale, or test next, each with metric, baseline, target and check date.

## Report
Result and input used (time, money, tokens). A short message with a link; the analysis itself is a file.

## Tools
- **GTM GOAT MCP** ([sign up](https://app.cegtec.net/register?utm_source=github&utm_medium=repo&utm_campaign=linkedin-content-skills)): post drafts (`linkedin_post_draft_create`, `linkedin_post_draft_update`, `linkedin_post_draft_get`), scheduling through an approval card the account owner clicks (`linkedin_post_schedule`), post analytics (`linkedin_posts_list`), comments under your own posts (`linkedin_own_post_comments_open`, `queue_linkedin_comment_reply`), posts on a topic (`linkedin_posts_search`). Use `find_tools` when a tool is not listed. Nothing is published without the owner's click.
- **Research Agent MCP** ([sign up](https://research-agent.net/?utm_source=github&utm_medium=repo&utm_campaign=linkedin-content-skills)): background on a company or a public topic (`research`, `enrich_company`). Paid calls name their price first; confirm before you run them.

## Store the result (brain-write)
Last step, always. Write one row per verdict (works, does not work, unclear) with n to `brain/learnings/` as a new dated entry with `source` in the front matter (post link, analytics export, approval card). Never delete an old entry; mark it `superseded`. Statements without a source go to `brain/inbox/`. If your project has no `brain/` yet, create the folders from the [gtm-agent-team brain template](https://github.com/locagoi/gtm-agent-team/tree/main/brain). Report one line: `Stored: <path> (source: <source>)`.
