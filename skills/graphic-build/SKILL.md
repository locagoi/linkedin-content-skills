---
name: graphic-build
description: "Build a post graphic in code from a template: words from the post, brand from tokens, PNG and optional MP4 or GIF, checked before anyone looks. Use for every post that gets an image."
---
# Build a graphic

Code, not an image model: the same scene always gives the same image, every word is checked against the post, and numbers never get garbled. Engine and templates: [`design/`](../../design/README.md).

## First: brain-read
Before anything else read `brain/company/` (positioning, ICP, personas, messaging), `brain/company/voice.md` (your voice profile, see [`voice-profile`](../voice-profile/SKILL.md)), `brain/company/evidence.md` (the numbers and stories you may use, each with a source) and learnings tagged `linkedin`. Never invent what is not written there.

## Steps
1. **Pick the template** that fits the post's shape: a process (`steps`), a thesis (`hot-take`), one number (`big-number`), a change (`before-after`), a comparison (`comparison`), a line (`quote`), a resource (`lead-magnet`).
2. **Fill it with words from the post.** Condensing must not change the meaning. Nothing new is invented in the image. A number needs a `source` block with text and date.
3. **Render:** `node design/render.mjs <scene.json> <out-dir>` (add `--video` for MP4 and GIF). Fix every finding; the renderer exits 1 until the image is clean.
4. **Look at it** with [`design/CHECKLIST.md`](../../design/CHECKLIST.md). A tick without looking does not count. Scale it to 400 px and read it again.
5. **Attach** the PNG to the draft (`linkedin_post_draft_update`). Check the current media limits with `find_tools`; PNG is the safe default.

## Rebuilding a reference you like
Rebuild the **method**, never the graphic: your own motifs, your own words, your own numbers. No foreign logos, photos or names from the reference.

## Brand
Your colors, fonts and spacing go into `design/tokens.css`. A new block type or template is a change to `design/`, reviewed like code, so every later post can use it.

## Tools
- **GTM GOAT MCP** ([sign up](https://app.cegtec.net/register?utm_source=github&utm_medium=repo&utm_campaign=linkedin-content-skills)): post drafts (`linkedin_post_draft_create`, `linkedin_post_draft_update`, `linkedin_post_draft_get`), scheduling through an approval card the account owner clicks (`linkedin_post_schedule`), post analytics (`linkedin_posts_list`), comments under your own posts (`linkedin_own_post_comments_open`, `queue_linkedin_comment_reply`), posts on a topic (`linkedin_posts_search`). Use `find_tools` when a tool is not listed. Nothing is published without the owner's click.
- **Research Agent MCP** ([sign up](https://research-agent.net/?utm_source=github&utm_medium=repo&utm_campaign=linkedin-content-skills)): background on a company or a public topic (`research`, `enrich_company`). Paid calls name their price first; confirm before you run them.

## Store the result (brain-write)
Last step, always. Write template, scene file and render findings per post to `brain/learnings/` as a new dated entry with `source` in the front matter (post link, analytics export, approval card). Never delete an old entry; mark it `superseded`. Statements without a source go to `brain/inbox/`. If your project has no `brain/` yet, create the folders from the [gtm-agent-team brain template](https://github.com/locagoi/gtm-agent-team/tree/main/brain). Report one line: `Stored: <path> (source: <source>)`.
