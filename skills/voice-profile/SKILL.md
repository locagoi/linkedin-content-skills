---
name: voice-profile
description: "Template for the account's voice: who speaks, for whom, and how a post starts and ends. Fill it once; every writing skill reads it. Use when setting up or when drafts sound wrong."
---
# Voice profile

The voice belongs to the account, not to the code. Fill `brain/company/voice.md` once with this template; every writing skill reads it. Another account swaps that file, not these skills.

```markdown
---
type: voice
owner: <person>
updated: <YYYY-MM-DD>
source: <where the examples come from>
---
# Voice: <account name>

## Who speaks
<role, experience, what this person has actually done>

## For whom
<the reader: role, situation, what they want, what they fear; link brain/company/personas.md>

## Language and address
<language, formal or informal address, words the reader uses, words to avoid>

## How a post starts
<how your posts open>

## How a post ends
<how your posts end>

## Shape
<line length (MAX_LINE_CHARS), images per post, numbers per post; comment keyword placement is the setting KEYWORD_PLACEMENT in kpis.md>

## Never
<phrases, tones and punctuation you never want>

## Three posts that sound right
<links or quotes of your own posts, with why>

## Learned rules
<filled by the loop: only rules with evidence, each with date and source>
```

## Rules that hold for any voice
- **Story from real life.** A post tells something the author lived or decided. No moment, no post; none is invented.
- **Evidence for every number.** Every number has a source in `brain/company/evidence.md` and keeps its qualifier.

## Example voice (one possible style)
Not a default. Copy what fits, drop the rest.
- Line 1 a hook with a contrast in a broad topic; line 2 the person in the moment; never an announcement.
- Short lines: write, then break harder than feels right.
- One image, at most one number.
- The last line is a question that is cheap to answer (either or), to a specific group, admitting you are not sure.
- Everyday words, no status report tone, no dashes as punctuation.

## Store the result (brain-write)
Last step, always. Write the filled voice profile (and later each learned rule) to `brain/company/voice.md` as a new dated entry with `source` in the front matter (post link, analytics export, approval card). Never delete an old entry; mark it `superseded`. Statements without a source go to `brain/inbox/`. If your project has no `brain/` yet, create the folders from the [gtm-agent-team brain template](https://github.com/locagoi/gtm-agent-team/tree/main/brain). Report one line: `Stored: <path> (source: <source>)`.
