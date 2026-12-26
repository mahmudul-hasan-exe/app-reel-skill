# app-reel

A skill for Claude that makes short vertical films (Reels, Shorts, TikTok) about a mobile app: 1080x1920, 60 fps, with cover, own music and post text. Made by SoftSync with the films of CalGo AI.

## Install

Claude Code, on any computer (for a private repository sign in to GitHub there first):

```
/plugin marketplace add mahmudul-hasan-exe/app-reel-skill
/plugin install app-reel@softsync
```

Or copy the folder `skills/app-reel` to `~/.claude/skills/`.

Then ask in any chat: "Make a reel about logging food by voice", or in Bengali: "মুখে বলে খাবার লেখার ফিচার দিয়ে একটা রিল বানাও".

Needs Node 20 or newer and ffmpeg.

## What is inside

| Path | What it is |
| --- | --- |
| `skills/app-reel/SKILL.md` | The way of working, the style and the checks |
| `skills/app-reel/template` | Remotion project: engine, three finished films, a starter film, music, characters |

By hand, in a copy of `template`: `npm ci`, `npm run music`, `scripts/film.sh test Starter`, `scripts/film.sh final Menu my-film`.

## Rights

Name, logo, characters and films of CalGo AI belong to SoftSync; use your own for another app. The fonts (Plus Jakarta Sans, Inter, Cairo, Amiko, Hind Siliguri, Noto) are under the SIL Open Font License. Remotion needs a company licence for larger companies: https://remotion.dev/license. Google Play and the Google Play logo are trademarks of Google LLC.
The handwriting in the introduction uses the font Bradley Hand of macOS; elsewhere choose another one in `src/Intro.tsx`.
