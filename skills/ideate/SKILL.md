---
name: ideate
description: "Collect, score and propose a few post ideas (MAX_IDEAS_PER_CARD) for the owner to approve. Use when the idea inbox is empty or a week is planned."
---
# Find ideas

## First: brain-read
Before anything else read `brain/company/` (positioning, ICP, personas, messaging), `brain/company/voice.md` (your voice profile, see [`voice-profile`](../voice-profile/SKILL.md)), `brain/company/evidence.md` (the numbers and stories you may use, each with a source) and learnings tagged `linkedin`. Never invent what is not written there.

Also check which pillar has had no post lately and which belief in `brain/company/messaging.md` has no post yet. No idea that an existing post or draft already covers.

## Data first, then the idea
1. **Collect** from your sources: questions buyers asked in calls (`brain/meetings/`), decisions of the week (`brain/decisions/`), comments under your posts, posts on your topics (`linkedin_posts_search`), news in your market. Report per source: solid, thin or empty. That report belongs in the answer even if a source gave nothing.
2. **Hold each candidate against your audience** (`brain/company/personas.md`): does it address a documented pain or a named hypothesis? If neither, it is not an idea for this channel.
3. **Each idea in three lines** (default), no more:
   - **Hook:** the first sentence as it would later stand
   - **Format:** post, carousel, series
   - **Why:** which gap, which signal, which question from the market
4. **Per idea also:** the contrarian thesis in one sentence (the belief it goes against, in half a sentence), the reader benefit (what they do differently tomorrow), the evidence it rests on, and an existing lead magnet if there is a call to action. Missing evidence: phrase it qualitatively or drop it; never inflate it.
5. **At most `MAX_IDEAS_PER_CARD` ideas** (default three, change in kpis.md) on one approval card. Ten cards are not a decision, they are a wall.

**No content before the yes.** A rejected idea should cost one message, not a draft with a graphic. Whether a post goes viral is open: never promise it, only measure it.

## Tools
- **GTM GOAT MCP** ([sign up](https://app.cegtec.net/register?utm_source=github&utm_medium=repo&utm_campaign=linkedin-content-skills)): post drafts (`linkedin_post_draft_create`, `linkedin_post_draft_update`, `linkedin_post_draft_get`), scheduling through an approval card the account owner clicks (`linkedin_post_schedule`), post analytics (`linkedin_posts_list`), comments under your own posts (`linkedin_own_post_comments_open`, `queue_linkedin_comment_reply`), posts on a topic (`linkedin_posts_search`). Use `find_tools` when a tool is not listed. Nothing is published without the owner's click.
- **Research Agent MCP** ([sign up](https://research-agent.net/?utm_source=github&utm_medium=repo&utm_campaign=linkedin-content-skills)): background on a company or a public topic (`research`, `enrich_company`). Paid calls name their price first; confirm before you run them.

## Store the result (brain-write)
Last step, always. Write the proposed ideas and, after the decision, the verdict with its reason to `brain/inbox/linkedin-ideas.md` as a new dated entry with `source` in the front matter (post link, analytics export, approval card). Never delete an old entry; mark it `superseded`. Statements without a source go to `brain/inbox/`. If your project has no `brain/` yet, create the folders from the [gtm-agent-team brain template](https://github.com/locagoi/gtm-agent-team/tree/main/brain). Report one line: `Stored: <path> (source: <source>)`.
