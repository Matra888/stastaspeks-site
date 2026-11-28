---
name: zimols-base
description: Shared visual and language rules for every Stasta Speks carousel. Use with any zimols category skill. Covers palette, type hierarchy, safe zones, photo handling, language per channel, and checks before rendering.
---

# Stasta Speks base system

- Background: paper `#F5F5F7` or dark `#1D1D1F`. No coloured full-bleed backgrounds except the agreed yellow `#F5B800` problem/CTA variant.
- Text: ink `#1D1D1F`. Never grey body text.
- Accent: green `#128C4A` (checks, pills, highlights). Claude orange `#D97757` only for the word "Claude".
- Font: Inter bold for headlines, regular for body.
- Three levels only: headline 84-120 px, one accent pill or highlight, body 40-46 px.
- One accent colour per slide. One emoji per caption at most.
- Safe zones: IG 1080×1350 with 110 px sides and 190 px bottom. LinkedIn 1200×1200 with 130 px sides and 110 px top; text never covers the face.
- Language: Instagram in Latvian, LinkedIn in English, unless the user says otherwise.
- Latvian: check macrons (ā ē ī ū ķ ļ ņ ģ č š ž) and "remārketings" with the macron.
- Numbers only from the user's table or a checked source, with the source named.
- Captions: hook, short explanation, one practical point, one question, one action (save or comment). Hashtags last.
- Renderer: `brand/zimols/render.js` with the JSON formats `cover`, `features`, `list`, `quotes`, `question`, `problem`, `dark`, `rows`, `title`.
