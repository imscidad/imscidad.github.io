# imscidad

Immigrant. Scientist. Dad. Taking it one day at a time.

The site is plain HTML, CSS and JavaScript with no build step, served by GitHub Pages at https://imscidad.com.

- `index.html`: the home page and the "Something I Do" page (the weekly updates)
- `weeks.js`: the weekly posts and weigh-ins
- `app.js`: page switching, the step gel and the weight helix
- `make.js`: the prompt and the picture notes for the "Make your own" page, with the `tour-*.webp` pictures (made-up data)
- `novel.html`: the example tool, which saves nothing
- `draw.js`: shared drawings, including the narrator, Dr. Ted Therm
- `style.css`: colors, type and layout

To add a week, add one entry at the top of `WEEKS` in `weeks.js` and one weigh-in at the end of `WEIGHTS`. Each week has its own link, such as `https://imscidad.com/#week-13`. Each entry's `order` lists the blocks its page shows, such as `strip`, `steps`, `lifts`, `pathway`, `story` and `parts`. Any other post has an `id`, a `label` and a `corner` note in place of `n` and `w`, and its link uses the `id`.

This repository is public. Drafts, raw logs and private notes don't belong in it.

© 2026 imscidad. All rights reserved. Please ask before reusing. The prompt on the "Make your own" page is free to use, change and share.
