---
name: write-post
description: "Turn an approved idea into a finished post draft with a graphic, ready for the owner's approval. The daily main path. Use after an idea is approved or on 'write a post about ...'."
---
# Write a post

## First: brain-read
Before anything else read `brain/company/` (positioning, ICP, personas, messaging), `brain/company/voice.md` (your voice profile, see [`voice-profile`](../voice-profile/SKILL.md)), `brain/company/evidence.md` (the numbers and stories you may use, each with a source) and learnings tagged `linkedin`. Never invent what is not written there.

If a file, a setting or a tool is missing, say so in one line and go on with what the owner gives you. Without a renderer, deliver the text only.

## Before the first sentence
1. **The scene comes from real life.** A post tells something the author lived or decided: a person in a moment, a conflict, an outcome. Pull it from `brain/meetings/`, `brain/decisions/` or the author's notes of the last days. The draft names its source in the head (`source:`). An idea the owner types counts as a source (`source: owner, <date>`); if the moment is missing, ask one question and never fill the gap yourself. No source, no story; no story, no post. "Nothing due" is a valid result.
2. **The strategy decides what about.** Check the topic against your content pillars in `brain/company/messaging.md`. A post that pays into none of them is not a post for this channel.
3. **Check for repeats** with `linkedin_posts_list` (without the tool: use the posts in the voice profile) and your drafts: the same argument twice costs more trust than it earns reach.

## Write
- **Hook first.** Run [`hooks`](../hooks/SKILL.md): `HOOK_VARIANTS` variants (default five, change in kpis.md), pick one with a reason.
- **Your voice,** as in `brain/company/voice.md`, and the hard rules in [`writing-rules`](../writing-rules/SKILL.md).
- **Your audience's words.** Would a buyer say this sentence on the phone? If not, rewrite. A term of art only if the reader uses it, and then explained.
- **Consequences, not internals.** Write about what the reader cares about (customers, time, revenue, decisions). Tools and infrastructure appear at most as a cause in half a sentence.
- **Line length** at most `MAX_LINE_CHARS`, and line breaks as your voice profile says.
- **The ending** as your voice profile says (for example a question that is cheap to answer).
- **Every number** has a source in `brain/company/evidence.md` and keeps its qualifier (base, period, date).

## Graphic
Build one with [`graphic-build`](../graphic-build/SKILL.md): a template from `design/templates/`, words only from the post, numbers only with a dated source. Render, fix every finding, look at it with the checklist.

## Hand over
**Without GTM GOAT:** save the post to `drafts/<YYYY-MM-DD>-<slug>.md` with `source:` in the head, show the text and skip to "Store the result". The owner posts it.

**With GTM GOAT:**
1. `linkedin_post_draft_create` with text and image (check the current image limits with `find_tools`; PNG is the safe default).
2. Read the draft back with `linkedin_post_draft_get`. Report only what the read back shows.
3. For a slot, request approval with `linkedin_post_schedule`; the owner clicks. Silence is not a yes.

## What never happens
Publishing without the owner's click. A made up detail or number. A sales pitch in the text. A customer name.

## Tools
- **GTM GOAT MCP** ([sign up](https://app.cegtec.net/register?utm_source=github&utm_medium=repo&utm_campaign=linkedin-content-skills)): post drafts (`linkedin_post_draft_create`, `linkedin_post_draft_update`, `linkedin_post_draft_get`), scheduling through an approval card the account owner clicks (`linkedin_post_schedule`), post analytics (`linkedin_posts_list`), comments under your own posts (`linkedin_own_post_comments_open`, `queue_linkedin_comment_reply`), posts on a topic (`linkedin_posts_search`). Use `find_tools` when a tool is not listed. Nothing is published without the owner's click.
- **Research Agent MCP** ([sign up](https://research-agent.net/?utm_source=github&utm_medium=repo&utm_campaign=linkedin-content-skills)): background on a company or a public topic (`research`, `enrich_company`). Paid calls name their price first; confirm before you run them.

## Store the result (brain-write)
Last step, always. Write the draft id, hook type, pillar and the source of the story to `brain/learnings/` as a new dated entry with `source` in the front matter (post link, analytics export, approval card). Never delete an old entry; mark it `superseded`. Statements without a source go to `brain/inbox/`. If your project has no `brain/` yet, create the folders from the [gtm-agent-team brain template](https://github.com/locagoi/gtm-agent-team/tree/main/brain). Report one line: `Stored: <path> (source: <source>)`.
