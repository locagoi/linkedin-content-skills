---
type: loop
name: linkedin
owner: <agent or person>
cadence: weekly
status: draft
---
# Loop: linkedin

Weekly review of posts and comments: what starts conversations, which hooks and formats carry, which single test runs next. Follows the loop standard in [gtm-agent-team loops](https://github.com/locagoi/gtm-agent-team/tree/main/loops). Copy this file into your private repo and fill the head.

## Head
| Field | Value |
|---|---|
| Metric (main KPI) | conversations and leads from posts per week |
| Efficiency KPI | leads per post |
| Cost KPI | time, money and tokens per post (writing, graphic, paid images) |
| Baseline | <value, period, source> |
| Target | <value, by YYYY-MM-DD> |
| Check date | <YYYY-MM-DD> |
| Minimum n | `MIN_POSTS_PER_ARM` per test, `MIN_POSTS_PER_PATTERN` per hook pattern, `MIN_CARDS_PER_TOPIC` per comment topic (set in `brain/company/kpis.md`) |
| Cadence | weekly, first working day (default, change in kpis.md) |

## What this loop may change
- **On its own:** measure, write reports and proposals, draft ideas and posts, mark changes `unclear`.
- **Only after a yes:** publishing or scheduling anything, posting comments, starting a test, changing the voice profile or the writing rules, paid image runs above budget.

## Data sources
| Number | Source |
|---|---|
| Impressions, reactions, comments, reposts per post | GTM GOAT `linkedin_posts_list` |
| Conversations and leads from posts | DMs and comment threads, your CRM's source field |
| Comment approvals and discards | `brain/learnings/comments.md` |
| Cost | tool credits, image costs log, time log, token log |

## Each run
1. `brain-read`: `kpis.md`, `voice.md`, learnings tagged `linkedin`, open decisions.
2. Run [`analyze`](../skills/analyze/SKILL.md): relative to the median in `BASELINE_WINDOW_DAYS`, outlier post types out, n on both sides.
3. Verdict per running test: works, does not work, unclear (below minimum n or thresholds not set: unclear, extend).
4. At most `MAX_PROPOSALS` proposals (default three) to `brain/decisions/` (`status: proposed`), each with evidence, the change on yes and the learning on no. Typical: a hook pattern to test, a pillar to pause, a comment topic to drop.
5. Report: result and input used (time, money, tokens).
6. `brain-write`: one row per verdict in `brain/learnings/`.

## After approval
- Implement only the approved change, one variable at a time, and note it in the decision file.
- `works` at the next check: the rule goes into `brain/company/voice.md` under "Learned rules".
- `does not work`: stop it and add a row to `does-not-work.md`.

## Skills this loop uses
[`analyze`](../skills/analyze/SKILL.md) · [`hooks`](../skills/hooks/SKILL.md) · [`ideate`](../skills/ideate/SKILL.md) · [`comments`](../skills/comments/SKILL.md)

## Schedule
- **Claude Code:** `/loop` or a scheduled task: "run loops/linkedin.md" weekly.
- **Codex and Cursor:** a cron job that starts the agent headless with the same instruction.
Nothing in this loop publishes, comments or changes the voice without approval.

## Run log
| Run | Verdict | Proposals | Approved | Report |
|---|---|---|---|---|
