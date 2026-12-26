# LinkedIn Content Skills: posts, comments and graphics from your own evidence, for Claude Code, Codex and Cursor

> Deutsch: [README.de.md](README.de.md)

**Your coding agent runs the craft of a LinkedIn presence so you only judge and approve.** Thirteen skills find ideas in what you actually lived, write hooks and posts in your voice, answer and leave comments, build the graphic in code and learn every week which posts start conversations. The skills read a shared company brain first and write what they learned back. Nothing is published or commented without the account owner's click.

## Start here: a first draft without an account

All you need is Claude Code, Codex or Cursor. No sign-up, no API key.

1. **Install the skills.**
   - **Claude Code:** `/plugin marketplace add locagoi/linkedin-content-skills`, then `/plugin install linkedin-content@linkedin-content-skills`. Or copy `skills/*` into `.claude/skills/` of your project.
   - **Codex and Cursor:** clone the repo next to your project and add one line to `AGENTS.md` (Codex) or a rule in `.cursor/rules/` (Cursor): "For LinkedIn work, read and follow `linkedin-content-skills/skills/<name>/SKILL.md`."
2. **Run `voice-profile`** and paste two or three of your own posts. Your agent writes your voice to `brain/company/voice.md`.
3. **Run `write-post`** with an idea, even half a sentence. You get a draft as a file in `drafts/`. A number without a source stays out; if the story is missing, the skill asks one question.

You post it yourself. When you want more:

- **Numbers and stories:** put the ones you may use, each with a source, into `brain/company/evidence.md`.
- **Your settings:** `MAX_LINE_CHARS`, `MIN_POSTS_PER_ARM`, `BASELINE_WINDOW_DAYS`, `KEYWORD_PLACEMENT` and the others go into `brain/company/kpis.md`. Some have defaults; tell your agent the others when it needs them.
- **Graphics:** set up the renderer once, see [`design/README.md`](design/README.md).

## Connect tools (optional)

Without tools you paste posts, comments and numbers, and you publish by hand. With them the agent does it for you, through approval cards.

1. **Sign up for GTM GOAT** to create post drafts, schedule them through an approval card, read post analytics and handle comments through MCP: [app.cegtec.net/register](https://app.cegtec.net/register?utm_source=github&utm_medium=repo&utm_campaign=linkedin-content-skills)
2. **Connect your agent.** Sign in runs through OAuth in the browser on first use. Clients without OAuth use the workspace key from **Extensions** in the web app ([docs](https://www.cegtec.net/en/gtm-goat/docs/interfaces/connecting-agents/?utm_source=github&utm_medium=repo&utm_campaign=linkedin-content-skills)). Then connect your LinkedIn account in the web app.

   **Claude Code**
   ```bash
   claude mcp add --transport http gtm-goat https://app.cegtec.net/api/mcp
   ```
   **Codex** (`~/.codex/config.toml`)
   ```toml
   [mcp_servers.gtm-goat]
   url = "https://app.cegtec.net/api/mcp"
   ```
   **Cursor** (`~/.cursor/mcp.json` or `.cursor/mcp.json`)
   ```json
   { "mcpServers": { "gtm-goat": { "url": "https://app.cegtec.net/api/mcp" } } }
   ```
3. **Optional: Research Agent** for background on companies and public topics: sign up at [research-agent.net](https://research-agent.net/?utm_source=github&utm_medium=repo&utm_campaign=linkedin-content-skills) and connect it as described in [lead-research-skills](https://github.com/cegtec/lead-research-skills).

> This describes a way of working, not a promise of reach or results.

## The skills

| Stage | Skill | Output |
|---|---|---|
| Set up | [`voice-profile`](skills/voice-profile/SKILL.md) | your voice in `brain/company/voice.md` |
| Set up | [`writing-rules`](skills/writing-rules/SKILL.md) | the hard rules every writer and checker loads |
| Ideas | [`ideate`](skills/ideate/SKILL.md) | a few ideas (`MAX_IDEAS_PER_CARD`) on one approval card |
| Write | [`hooks`](skills/hooks/SKILL.md) | hook variants (`HOOK_VARIANTS`), one picked with a reason |
| Write | [`write-post`](skills/write-post/SKILL.md) | post draft with graphic, source of the story in the head |
| Write | [`repurpose`](skills/repurpose/SKILL.md) | a post from a guide, case or older post |
| Graphic | [`graphic-build`](skills/graphic-build/SKILL.md) | PNG (and MP4, GIF) from a template, checked |
| Graphic | [`news-graphic`](skills/news-graphic/SKILL.md) | image for a news post, licences and real person rules |
| Publish | [`schedule-post`](skills/schedule-post/SKILL.md) | slot requested through the owner's approval card |
| Comments | [`comments`](skills/comments/SKILL.md) | reply and comment drafts, each approved |
| Comments | [`comment-rules`](skills/comment-rules/SKILL.md) | what a comment must and must not be |
| Learn | [`analyze`](skills/analyze/SKILL.md) | weekly verdicts and one test, at most `MAX_PROPOSALS` decisions |
| In GTM GOAT | [`linkedin-weekly-posts`](skills/linkedin-weekly-posts/SKILL.md) | the weekly post loop as it runs inside GTM GOAT, mirrored from its catalog |

Plus [`design/`](design/README.md), the graphic renderer with templates and checks, and [`loops/linkedin.md`](loops/linkedin.md), the weekly loop.

Positioning, personas and messaging live in [gtm-strategy-skills](https://github.com/locagoi/gtm-strategy-skills); these skills read them from `brain/company/`.

## How it works

- **Story from real life.** A post starts from something the author lived or decided, with its source. No moment, no post.
- **Evidence or no number.** Every number has a source and keeps its qualifier; the graphic may only use words that stand in the post.
- **Drafts only.** Posts, comments and replies are drafts; the account owner approves each one. Silence is not a yes.
- **Learn with evidence.** Compare posts relative to your own median, drop outlier post types, keep n on both sides; below your minimum n the verdict is "unclear, extend".

```
ideate -> hooks -> write-post -> graphic-build -> schedule-post (owner clicks)
                 comments every day (owner approves each)
             analyze every week -> brain/learnings -> voice.md rules
```

## Runs in GTM GOAT

The skill [`linkedin-weekly-posts`](skills/linkedin-weekly-posts/SKILL.md) runs natively in GTM GOAT; with any agent via the GTM GOAT MCP. It is mirrored from the GTM GOAT catalog.

Outreach from LinkedIn content runs as plays in [gtm-outbound-skills](https://github.com/locagoi/gtm-outbound-skills/tree/main/gtm/plays):

- [own-post-engagers](https://github.com/locagoi/gtm-outbound-skills/tree/main/gtm/plays/own-post-engagers): engagers of your own posts into conversations
- [post-to-pipeline](https://github.com/locagoi/gtm-outbound-skills/tree/main/gtm/plays/post-to-pipeline): reactors to posts on your topic, LinkedIn plus email

## Related repos

[gtm-agent-team](https://github.com/locagoi/gtm-agent-team) (hub, brain and loops) · [gtm-strategy-skills](https://github.com/locagoi/gtm-strategy-skills) (positioning, messaging) · [b2b-sales-skills](https://github.com/locagoi/b2b-sales-skills) (from reply to deal) · [gtm-outbound-skills](https://github.com/locagoi/gtm-outbound-skills) (campaigns) · [lead-research-skills](https://github.com/cegtec/lead-research-skills) · [ai-search-skills](https://github.com/locagoi/ai-search-skills) · [agent-friendly-website](https://github.com/locagoi/agent-friendly-website)

**Powered by GTM GOAT:** post drafts, approval cards, post analytics, comments and a hosted brain with a knowledge graph in one place. [Sign up](https://app.cegtec.net/register?utm_source=github&utm_medium=repo&utm_campaign=linkedin-content-skills).

## Contributing and license

See [CONTRIBUTING.md](CONTRIBUTING.md). MIT, see [LICENSE](LICENSE). The design engine depends on Playwright (Apache 2.0), installed separately.
