# FalahTool

Live link for now: https://zahidkhan-vydra.github.io/global-money/

Production structure:

```text
index.html
404.html
.nojekyll
tools.html
blog.html
about.html
contact.html
faq.html
privacy.html
terms.html
sitemap.html
sitemap.xml
robots.txt
favicon.svg
readme.md
css/style.css
js/app.js
js/links.js
assets/hero.svg
category/  (11 pages)
tool/      (110 tool pages)
blog/      (122 guide pages)
```

Rules used in this build:

- index.html is in the root.
- All file names are lowercase.
- Root pages use relative paths like ./css/style.css and ./js/app.js.
- Sub-folder pages use relative paths like ../css/style.css and ../js/app.js.
- .nojekyll is in the root.
- No CNAME file yet. Domain will be added later.
- 404.html is self-contained with inline CSS/JS fallback.

GitHub Pages setting: Deploy from a branch, branch main, folder / (root).
Custom domain box: keep empty for now.

For browser upload, use global-money-upload-5-folders.zip.
Open Folder-1, select everything inside it, drag it to GitHub Upload files, then Commit.
Repeat for Folder-2 to Folder-5.
Do not upload Folder-1 itself into the repository.

Relative path rule for /global-money/: root pages use ./css/, ./js/, ./images/ and ./assets/. Tool, blog and category pages use ../css/, ../js/, ../images/ and ../assets/ because they are one folder deep.
