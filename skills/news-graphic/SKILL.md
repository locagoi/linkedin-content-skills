---
name: news-graphic
description: "Pick and build the image for a news or opinion post: a headline clipping, an illustrated scene, or a text meme, with licensing and real person rules. Use together with a news post."
---
# News graphic

## First: brain-read
Before anything else read `brain/company/` (positioning, ICP, personas, messaging), `brain/company/voice.md` (your voice profile, see [`voice-profile`](../voice-profile/SKILL.md)), `brain/company/evidence.md` (the numbers and stories you may use, each with a source) and learnings tagged `linkedin`. Never invent what is not written there.

Numbers and lines always come from code, never from an image generator. Nothing is published without the owner's click.

## Which kind
| Kind | When | How |
|---|---|---|
| **A Headline clipping** (default for news) | one news item as the anchor of your opinion | your own headline in your own words, a licensed photo, a data series drawn in code |
| **B Illustrated scene** | a metaphor with numbers on signs | an image model for the scene only; every number, sign and line as an overlay from code |
| **C Text meme** | one quote plus a small chart, no photo | built fully in code |

## A Headline clipping
1. Your own headline in your own words. No one to one copy of a newspaper layout, no agency photo.
2. **A real photo with a licence** that allows your use (for example CC BY, CC BY SA or public domain from Wikimedia Commons). Crop only, no retouching. Author, licence and source in the caption.
3. **Logos** unchanged (no recolouring, no distortion), on a light plate; caption "<brand> is a trademark of <company>."
4. The **thesis** short and large, never over a face or a logo.
5. **A data series drawn in code,** with axis, end value and "as of <date>" in the caption. Never paste a screenshot.
6. Caption at the bottom: photo credit, data as of, trademark note.

Optional note: if your post shows a market price, add the disclaimers your jurisdiction needs.

## B Illustrated scene
1. Estimate the cost before every paid run, one attempt per run, and log every paid run (date, post, model, cost, file) in `brain/learnings/image-costs.md`.
2. Stay within `IMAGE_BUDGET_PER_WEEK`; above it, stop and ask the owner.
3. Never generate numbers, signs or lines: add them as overlays in code.

## C Text meme
The quote in quotation marks, below it the chart with the number. Joke about the situation, never about the person.

## Real people
Default is a **real photo with a licence.** An AI image of a real person only on the owner's explicit say and with a visible label "AI generated image". **No** animated AI video of a real person. Personality and trademark rights are checked or listed as an open point on the approval card.

## Formats
PNG at 1080 x 1350 (default, change per scene), also when a GIF or MP4 follows. Check your platform's current media limits before you attach.

## Checklist (look at every file)
- [ ] Every number is in the draft with its source and "as of" date
- [ ] Photo licence and author in the caption; logo unchanged plus trademark note
- [ ] Text readable at 400 px wide, no overlap of thesis, logo or face
- [ ] Comment keyword placed as `KEYWORD_PLACEMENT` says, no screenshot leftovers
- [ ] PNG within limits; paid runs logged
- [ ] Open points on the card: personality rights, trademark rights, data freshness

## Tools
- **GTM GOAT MCP** ([sign up](https://app.cegtec.net/register?utm_source=github&utm_medium=repo&utm_campaign=linkedin-content-skills)): post drafts (`linkedin_post_draft_create`, `linkedin_post_draft_update`, `linkedin_post_draft_get`), scheduling through an approval card the account owner clicks (`linkedin_post_schedule`), post analytics (`linkedin_posts_list`), comments under your own posts (`linkedin_own_post_comments_open`, `queue_linkedin_comment_reply`), posts on a topic (`linkedin_posts_search`). Use `find_tools` when a tool is not listed. Nothing is published without the owner's click.
- **Research Agent MCP** ([sign up](https://research-agent.net/?utm_source=github&utm_medium=repo&utm_campaign=linkedin-content-skills)): background on a company or a public topic (`research`, `enrich_company`). Paid calls name their price first; confirm before you run them.

## Store the result (brain-write)
Last step, always. Write image kind, licences used and open legal points per post to `brain/learnings/` as a new dated entry with `source` in the front matter (post link, analytics export, approval card). Never delete an old entry; mark it `superseded`. Statements without a source go to `brain/inbox/`. If your project has no `brain/` yet, create the folders from the [gtm-agent-team brain template](https://github.com/locagoi/gtm-agent-team/tree/main/brain). Report one line: `Stored: <path> (source: <source>)`.
