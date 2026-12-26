---
name: app-reel
description: Makes short vertical films (Instagram Reels, Shorts, TikTok, 1080x1920, 60 fps) that show a feature of a mobile app, with cover picture, own music and post text, in Remotion. Use when the user asks for a reel, promo, feature or introduction video of CalGo AI or of another app ("make a video about this feature", "reel banao", "ভিডিও বানাও", "ফিচার দিয়ে ভিডিও"), for a cover of such a film, or for a change to one made with it.
---

# App reel

A film of 25 to 40 seconds: a problem, the feature on real pages of the app in a phone, the end page. The template holds the
engine, three finished films as models and a starter. The style was worked out with the owner of CalGo AI: keep to it.

## Before you build
1. **Where to work.** If a project with `src/Intro.tsx` and `src/kit.tsx` exists (for CalGo AI: `marketing-reel`), work there and leave its finished films as they are. Otherwise copy `template/` from this skill's folder to a new folder, then `npm ci` and `npm run music`. Needs Node 20 or newer and `ffmpeg`.
2. **Choose the feature with the user.** If they did not name one, or asked to discuss it, suggest one with a five line story and two or three others, and wait.
3. **Read the real feature** in the source of the app (or its design): words, order of the pages, sizes, rules, how things are calculated. The film shows only what the app does. Where a design differs from the app, follow the app. No source at hand: ask for screenshots.
4. For another app than CalGo AI: change `src/brand.ts`, `Mark` in `src/Intro.tsx`, `public/intro/icon.svg`; use that app's own characters or none.

## Style
- Flat 2D, white page, light circles behind the phone. No 3D.
- Short bold lines, two to four words, rising word by word, one word in the main colour.
- Smooth, calm, premium: one camera, long soft easing, pages slide. Nothing shakes, bounces or spins.
- A realistic Android phone (`Phone`), a fingertip (`Touch`) at every tap.
- Characters: only the app's own. For CalGo AI our apple, fruits, vegetables and the streak fire, from the `.riv` files. Never people, and in "photos" the apple stands in.
- Honest: example numbers that add up (kcal = 4 x protein + 4 x carbs + 9 x fat, totals, dates, days), no invented reviews, users or promised results.
- Say to the user when something is shortened, such as waiting for the AI.

## Story
| Seconds | Scene |
| --- | --- |
| 0 to 3 | Hook: a question or problem everybody knows, with the character |
| 3 to 6 | Why it matters, one picture |
| 6 to 20 | The phone: two or three taps, each with one short line; zoom in on the result |
| to the end | One line as promise, logo, name, tagline, Google Play |

End page (`Ending`, `End`):
- `soon` (only in the introduction): official Google Play logo with "Coming soon to". Right while the app is not in the store.
- otherwise "Download the app" and Google's own badge. By Google's rules only for apps that are on Google Play: tell the user to post it after the release.
- Logo and badge of Google are never redrawn, recoloured or put on green. Keep a quarter of the badge's height free around it.

## Build
1. Copy `src/Starter.tsx` to a new file, or take the nearest film as model: `Menu.tsx` (scan, result, log), `Weight.tsx` (chart, sheet, photos), `Intro.tsx` (many features). Add it to `Root.tsx`. Every film is its own file.
2. Times are plan seconds; one plan second is `SLOW` (1.12) real seconds. `Character` needs real seconds: `from={plan * SLOW}`. `Later.Provider` moves a part in time.
3. A page is drawn in points, 390 by 846, and scaled by 658/390. Point (x, y) of the page stands at 211 + 1.687x, 661 + 1.687y while the phone is at its place.
4. Titles: at most about 950 px wide; size 104 to 146.
5. Music: copy `scripts/starter-music.mjs`, put a soft sound at every tap and arrival, `end` = plan second of the end page, an odd number. Run it into `public/<film>.wav`.
6. Cover (`Cover.tsx`): 1080x1920, the question or promise in large words, all words between y 240 and 1680 because the profile shows only the middle.

## Check
- `scripts/film.sh test <Id>`: read `out/<Id>-sheet.png`. Look for words at the edge, empty moments between scenes, text on text, taps beside the button, jumps when a layer takes over from another. Look at single pictures in a larger size as well.
- `scripts/film.sh final <Id> <name>`, `scripts/film.sh cover <Id> <name>`: about -14 LUFS, peak below -1, the length as planned. Read the sheet of the finished film again. 4K only when asked: add `4k`, in the background.
- You cannot hear: tell the user to listen once.
- After a change in a shared part, render one picture of the older films and compare.

## Hand over
Send film and cover, a short list of the scenes, what is an example, and ask whether it is final. After the yes give the post text (English, hook, three points, a call to action, about five tags). The user posts personally: never publish, send or put anything on a phone without a clear yes. Answer in the language of the user, in simple words.
