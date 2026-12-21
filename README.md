# 伟康药行 · Kedai Ubat Wey Cang

[Visit the website](https://shengyaosiew.github.io/weycang_website/)

A static, trilingual guide to the shop in Batu Pahat, Johor. The first visit opens in Simplified Chinese. The language menu also offers English and Bahasa Melayu. The browser saves that choice locally.

## Maintaining the site

- Edit the Chinese page, business details, opening hours, and structured data in `index.html`. Keep the structured data and visible hours in sync.
- Edit the corresponding English and Malay text in `site.js`.
- Set typography, colours and responsive layouts in `style.css`.
- Keep only web-ready exports in `media/`. The local camera originals under `asset/` and work files under `.work/` are excluded from Git.
- The calligraphy is a subset of Ma Shan Zheng, distributed under the [SIL Open Font License](media/OFL-MaShanZheng.txt). Include any new headline characters when updating the subset.

## Preview and deployment

Run `python -m http.server 8000 --bind 127.0.0.1` in the project folder and visit [the local preview](http://127.0.0.1:8000/). No build step or package installation is required. GitHub Pages serves the root of `main` after each push...
