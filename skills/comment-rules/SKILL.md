---
name: comment-rules
description: "Rules for comments under other people's posts and replies under your own. Load before a comment is written or judged."
---
# Comment rules

Voice and hard rules: [`voice-profile`](../voice-profile/SKILL.md) and [`writing-rules`](../writing-rules/SKILL.md). This file says what a COMMENT is on top of that.

- **Value, never praise.** No "great post", no summary of the post. One thought from your own experience, or a concrete observation the author did not already write.
- **Short.** At most `MAX_COMMENT_SENTENCES` sentences (default three, change in kpis.md) and `MAX_COMMENT_CHARS` characters. Sentence one is a thought; the last may be an honest, concrete question that shows you read the post. No rhetorical question, no bait.
- **No pitch, no link, no hashtag, no emoji, no dash, no offer, no "message me".** Your company name never appears as advertising.
- **No number by default.** Only numbers on your allow list (with source and context). A forced number is worse than none.
- **No customer names, no customer data.**
- **Only your account's language.** Posts in another language are not suggested.
- **Nothing to say? Skip.** A missing comment costs nothing; an empty one hurts the profile. Never bend a topic toward sales when the post is not about it.
- **Check the history.** If the account already commented under this author within `COMMENT_COOLDOWN_DAYS` days, no second comment.
- **Replies under your own posts:** same rules; short, personal, about the comment, within `REPLY_WITHIN_HOURS`.
- **Learn:** every discard with a reason and every edit request is a rule candidate.
