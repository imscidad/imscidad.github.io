# imscidad

Immigrant. Scientist. Dad. Taking it one day at a time.

The site is plain HTML, CSS and JavaScript with no build step, served by GitHub Pages at https://imscidad.com.

- `index.html`: the home page and the "Something I Do" page (the weekly updates)
- `weeks.js`: the weekly posts and weigh-ins
- `app.js`: page switching, the step gel and the weight helix
- `make.js`: the prompt and the picture notes for the "Make your own" page, with the `tour-*.webp` pictures (made-up data)
- `novel.html`: the example tool, which saves nothing
- `books.js`: the list of picture books on the "Adventures of Bodhi" page
- `books/`: the picture books. Each has a small page and a story file, such as `hello-ted.html` and `hello-ted.js`. They share `cast.js` (the characters and places), `book.js` (the page turning and printing) and `book.css`
- `draw.js`: shared drawings, including the narrator, Dr. Ted Therm
- `style.css`: colors, type and layout
- `week-14.html` and the other post pages, and `previews/`: made by `tools/make-pages.js`, so don't edit them by hand

To add a week, add one entry at the top of `WEEKS` in `weeks.js` and one weigh-in at the end of `WEIGHTS`. Then run `node tools/make-pages.js`, which needs Playwright. It gives every post its own page, such as `https://imscidad.com/week-13`, and the picture that shows when the link is shared. Run it again after any change to `index.html` too. The graph at the top of the updates page reads `WEIGHTS`, so it updates by itself. Older links such as `https://imscidad.com/#week-13` still work. Each entry's `order` lists the blocks its page shows, such as `strip`, `steps`, `lifts`, `pathway`, `story` and `parts`. Any other post has an `id`, a `label` and a `corner` note in place of `n` and `w`, and its link uses the `id`.

To add a picture book, add its page and story file in `books/` and one entry at the top of `BOOKS` in `books.js`. Then run `node tools/make-pages.js`, which also makes the cover picture. To make a PDF, open the book's page in a wide window and print it.

This repository is public. Drafts, raw logs and private notes don't belong in it.

© 2026 imscidad. All rights reserved. Please ask before reusing. The prompt on the "Make your own" page is free to use, change and share.
