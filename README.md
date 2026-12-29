# Paws Through Time

Website for **Paws Through Time**, 60-second animated history Shorts with Lavi, the time-travelling cat.
Live at https://dev-husam.github.io/paws-through-time/

A static site (HTML + CSS + a little JS); there is no build step.

- `index.html`: the page. To add an episode, copy an `<article class="ep">` block and set: `id` (short name), `data-yt` (YouTube video id), `data-release` (when the Short goes public), `data-year` (year of the history, for sorting; negative for BC), `data-topics` (`inventions`, `food`, `ancient`, `odd`), the texts, and a 360×640 cover in `assets/episodes/<id>.webp`. Until its release time the card shows "Coming <date>"; keep `class="ep soon"` and the channel link in the HTML until then.
- `script.js`: unlocks episodes, picks the latest one, filters, sorting and the in-page player. After changing it or `style.css`, raise the `?v=` number in `index.html`.
- `assets/`: logos, Lavi artwork, stickers, fonts (Fredoka and Nunito, SIL OFL), and the press kit.

© 2026 husam maher. Lavi and Paws Through Time are original characters; the artwork may not be reused without permission.
