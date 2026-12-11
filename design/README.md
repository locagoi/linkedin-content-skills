# Design engine: post graphics from a scene file

Graphics are built in code, not drawn by an image model. A scene is a small JSON file; the renderer turns it into a PNG (and, on request, an MP4 and a GIF) and checks it before you look at it.

```
scene.json  ->  render.mjs  ->  PNG (+ MP4, GIF)  +  meta.json with findings
```

## Setup

```bash
cd design
npm install                       # installs Playwright (Apache 2.0)
npx playwright install chromium   # the browser that renders the page
```

`--video` also needs `ffmpeg` on your PATH. If Playwright already lives elsewhere, point to it with `PLAYWRIGHT_PACKAGE=<absolute path to that package.json>` and, if needed, `CHROMIUM_PATH=<browser executable>`.

## Use

```bash
node design/render.mjs design/examples/acme-steps.json out            # PNG and checks
node design/render.mjs design/examples/acme-steps.json out --video    # plus MP4 and GIF
node --test design/test/checks.test.mjs                               # checks, no browser needed
```

Exit 0 means rendered and every check passed. Exit 1 means findings; the files are still written so you can look at them. The findings are printed and stored in `<slug>.meta.json`.

## Make your own graphic

1. Copy a template from [`templates/`](templates/) to your project, for example `graphics/my-post.json`.
2. Replace every `{{...}}` with words from your post. Set `"post"` to the path of the post file (relative to the scene file).
3. Render and fix every finding. Then look at the image yourself: [`CHECKLIST.md`](CHECKLIST.md).

| Template | When |
|---|---|
| `hot-take` | one contrarian thesis, backed by something you lived or measured |
| `steps` | a process or playbook the reader can copy |
| `big-number` | one number with base and date |
| `before-after` | a change, side by side |
| `comparison` | two to four values as bars |
| `quote` | one sentence, with permission |
| `lead-magnet` | an existing resource with a comment keyword; use it when `KEYWORD_PLACEMENT` is `image` |

Blocks: `headline`, `text`, `steps`, `bignumber`, `compare`, `split`, `quote`, `keyword`, `source`. `**word**` highlights a word. Each block appears one after the other; `"at": <seconds>` sets a start time. The animation is a pure function of time, so the still and every frame are reproducible.

## Your brand

All colors, fonts, radius and padding live in [`tokens.css`](tokens.css). Replace the neutral defaults with your own. The default font stack starts with Inter (SIL Open Font License); install it on the machine that renders, or put your own font first. Never commit font files you do not have the right to redistribute. Logos and photos stay in your private project.

## What the renderer checks

| Check | Fails when |
|---|---|
| Template filled | `{{...}}` or `<...>` is left in the scene |
| Words | a word in the graphic does not appear in the post (numbers excepted) |
| Source | a number block has no `source` block with text and date |
| Contrast | text on background, muted on background, text on accent or text on surface is below 4.5 |
| Layout | a block leaves the side margin, runs into the footer, or text is cut off; content taller than the canvas |
| Size | a PNG or GIF is above `MAX_IMAGE_MB` (default 5; check your platform's current limits) |

Canvas: 1080 x 1350 (4:5) by default (change per scene), `"format": "1x1"` for 1080 x 1080.

The checks do not judge whether the image is good or matches the post's message. A human or a reviewer agent does that with the checklist.
