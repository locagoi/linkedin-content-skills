---
name: comments
description: "The commenting loop: replies under your own posts and comments under other people's posts on your topics. Drafts only; the owner approves each one. Use to run a round or to check how commenting goes."
---
# Comments

## First: brain-read
Before anything else read `brain/company/` (positioning, ICP, personas, messaging), `brain/company/voice.md` (your voice profile, see [`voice-profile`](../voice-profile/SKILL.md)), `brain/company/evidence.md` (the numbers and stories you may use, each with a source) and learnings tagged `linkedin`. Never invent what is not written there.

Rules for every comment: [`comment-rules`](../comment-rules/SKILL.md). A comment is final (in practice it cannot be taken back), so it is never posted without the owner's yes.

## Track A: replies under your own posts
1. Open comments with `linkedin_own_post_comments_open`. Without the tool, ask the owner to paste them.
2. Draft a reply per comment: short, personal, about that comment. Queue it with `queue_linkedin_comment_reply`; the owner approves. Without the tool, hand over the text; the owner posts it.
3. Measure the reply time against `REPLY_WITHIN_HOURS`.

## Track B: comments under other people's posts
1. **Find** posts on your topics (`linkedin_posts_search`, keywords from `brain/company/messaging.md`), sorted by engagement. Without the tool, ask the owner for links or texts.
2. **Filter:** your language, at most `MAX_POST_AGE_HOURS` old, minimum engagement, no bait, no repost, no job post, no author you commented on in the last `COMMENT_COOLDOWN_DAYS` days.
3. **At most `MAX_COMMENT_SUGGESTIONS_PER_DAY` suggestions,** each on a short approval card: author with context and post link, the comment text, approve or discard.
4. **Draft, then check hard:** a checker passes only what keeps the rules. Nothing worth saying: **skip**.

## Reactions
| Reaction | Then |
|---|---|
| approve | post the comment once; record it before any other step so it never goes twice |
| discard | the reason (also given later) becomes a learning signal |
| text in the thread | revise, new card in the same thread |
| silence | nothing is posted; the card expires |

## Learn
Every discard with a reason and every edit request goes to `brain/learnings/comments.md`. A topic whose suggestions are mostly discarded over at least `MIN_CARDS_PER_TOPIC` cards is paused (reversible).

## Tools
- **GTM GOAT MCP** ([sign up](https://app.cegtec.net/register?utm_source=github&utm_medium=repo&utm_campaign=linkedin-content-skills)): post drafts (`linkedin_post_draft_create`, `linkedin_post_draft_update`, `linkedin_post_draft_get`), scheduling through an approval card the account owner clicks (`linkedin_post_schedule`), post analytics (`linkedin_posts_list`), comments under your own posts (`linkedin_own_post_comments_open`, `queue_linkedin_comment_reply`), posts on a topic (`linkedin_posts_search`). Use `find_tools` when a tool is not listed. Nothing is published without the owner's click.
- **Research Agent MCP** ([sign up](https://research-agent.net/?utm_source=github&utm_medium=repo&utm_campaign=linkedin-content-skills)): background on a company or a public topic (`research`, `enrich_company`). Paid calls name their price first; confirm before you run them.

## Store the result (brain-write)
Last step, always. Write approved, discarded (with reason) and skipped comments to `brain/learnings/comments.md` as a new dated entry with `source` in the front matter (post link, analytics export, approval card). Never delete an old entry; mark it `superseded`. Statements without a source go to `brain/inbox/`. If your project has no `brain/` yet, create the folders from the [gtm-agent-team brain template](https://github.com/locagoi/gtm-agent-team/tree/main/brain). Report one line: `Stored: <path> (source: <source>)`.
