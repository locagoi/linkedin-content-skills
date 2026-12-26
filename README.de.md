> English: see [README.md](README.md). Dies ist die deutsche Kurzfassung.

# LinkedIn Content Skills: 13 Skills für deine LinkedIn-Posts

Dein KI-Agent sammelt Ideen, schreibt Hooks und Posts in deinem Ton, baut das Bild dazu und entwirft Antworten auf Kommentare. Alles bleibt Entwurf, bis du Ja sagst. Für Claude Code, Codex und Cursor. Die Skills selbst sind auf Englisch, schreiben aber in der Sprache deines Ton-Profils.

## Der erste Entwurf, ohne Konto

Du brauchst nur Claude Code, Codex oder Cursor. Keine Anmeldung, kein Schlüssel.

1. **Installieren.** In Claude Code: `/plugin marketplace add locagoi/linkedin-content-skills`, dann `/plugin install linkedin-content@linkedin-content-skills`. Für Codex und Cursor: Repo klonen und in `AGENTS.md` bzw. `.cursor/rules/` auf `skills/<name>/SKILL.md` verweisen.
2. **Ton aufschreiben.** Schreib deinem Agenten „Nutze voice-profile“ und füge zwei, drei eigene Posts ein.
3. **Ersten Post schreiben.** „Nutze write-post“, dazu deine Idee, ein halber Satz reicht. Fehlt die Geschichte dazu, fragt er einmal nach. Du bekommst einen Entwurf als Datei in `drafts/`.

Veröffentlichen musst du selbst.

## Die 13 Skills

| Schritt | Skill | Was du bekommst |
|---|---|---|
| Vorbereiten | [`voice-profile`](skills/voice-profile/SKILL.md) | deinen Ton, aufgeschrieben |
| Vorbereiten | [`writing-rules`](skills/writing-rules/SKILL.md) | feste Regeln fürs Schreiben und Prüfen |
| Ideen | [`ideate`](skills/ideate/SKILL.md) | wenige Ideen zur Auswahl |
| Schreiben | [`hooks`](skills/hooks/SKILL.md) | mehrere erste Zeilen, eine mit Begründung gewählt |
| Schreiben | [`write-post`](skills/write-post/SKILL.md) | den Post als Entwurf |
| Schreiben | [`repurpose`](skills/repurpose/SKILL.md) | einen Post aus einem Leitfaden, einem Kundenfall oder einem alten Post |
| Bild | [`graphic-build`](skills/graphic-build/SKILL.md) | eine geprüfte Grafik aus einer Vorlage (einmal einrichten: [`design/README.md`](design/README.md)) |
| Bild | [`news-graphic`](skills/news-graphic/SKILL.md) | ein Bild zu einer Nachricht, mit Regeln für Lizenzen und Personen |
| Planen | [`schedule-post`](skills/schedule-post/SKILL.md) | einen Termin, den du freigibst |
| Kommentare | [`comments`](skills/comments/SKILL.md) | Entwürfe für Antworten und Kommentare |
| Kommentare | [`comment-rules`](skills/comment-rules/SKILL.md) | was ein Kommentar darf und was nicht |
| Auswerten | [`analyze`](skills/analyze/SKILL.md) | einmal pro Woche: was wirkt, was nicht, was unklar ist |
| In GTM GOAT | [`linkedin-weekly-posts`](skills/linkedin-weekly-posts/SKILL.md) | den Wochenablauf, wie er in GTM GOAT läuft |

## Mehr mit Werkzeugen, freiwillig

Ohne Werkzeuge fügst du Posts, Kommentare und Zahlen von Hand ein. Mit GTM GOAT, verbunden mit deinem Agenten und deinem LinkedIn-Konto, plant der Agent Posts über eine Freigabekarte, liest Zahlen und Kommentare. Anleitung: [README.md](README.md#connect-tools-optional).

Das beschreibt eine Arbeitsweise und ist kein Versprechen für Reichweite oder Ergebnisse. Lizenz: MIT.
