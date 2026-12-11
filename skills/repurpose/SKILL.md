---
name: repurpose
description: "Turn existing material into a LinkedIn post: a guide, an article, a case with an approved number, or an old post whose number changed."
---
# Repurpose

## First: brain-read
Before anything else read `brain/company/` (positioning, ICP, personas, messaging), `brain/company/voice.md` (your voice profile, see [`voice-profile`](../voice-profile/SKILL.md)), `brain/company/evidence.md` (the numbers and stories you may use, each with a source) and learnings tagged `linkedin`. Never invent what is not written there.

## Good sources, in this order
1. A guide or playbook you already publish (the lead magnet exists).
2. A case with a number the customer approved for publication.
3. One of your own posts that worked and whose number has changed since.

## Rules
- **No double work.** Check `linkedin_posts_list` and your drafts first. The same argument twice costs more trust than it brings reach.
- **Repurposing means rewriting.** A shortened article is not a post. What is the derivation in the article is the first sentence of the post.
- **The qualifier travels with the number.** The most common mistake in this class: the number moves, its base, period and date do not.
- Then continue with [`write-post`](../write-post/SKILL.md) from "Write".

## Tools
- **GTM GOAT MCP** ([sign up](https://app.cegtec.net/register?utm_source=github&utm_medium=repo&utm_campaign=linkedin-content-skills)): post drafts (`linkedin_post_draft_create`, `linkedin_post_draft_update`, `linkedin_post_draft_get`), scheduling through an approval card the account owner clicks (`linkedin_post_schedule`), post analytics (`linkedin_posts_list`), comments under your own posts (`linkedin_own_post_comments_open`, `queue_linkedin_comment_reply`), posts on a topic (`linkedin_posts_search`). Use `find_tools` when a tool is not listed. Nothing is published without the owner's click.
- **Research Agent MCP** ([sign up](https://research-agent.net/?utm_source=github&utm_medium=repo&utm_campaign=linkedin-content-skills)): background on a company or a public topic (`research`, `enrich_company`). Paid calls name their price first; confirm before you run them.

## Store the result (brain-write)
Last step, always. Write which source was repurposed into which draft to `brain/learnings/` as a new dated entry with `source` in the front matter (post link, analytics export, approval card). Never delete an old entry; mark it `superseded`. Statements without a source go to `brain/inbox/`. If your project has no `brain/` yet, create the folders from the [gtm-agent-team brain template](https://github.com/locagoi/gtm-agent-team/tree/main/brain). Report one line: `Stored: <path> (source: <source>)`.
