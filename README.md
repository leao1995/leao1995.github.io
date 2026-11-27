# Yang Li — personal homepage

A small Jekyll site that GitHub Pages builds on every push (no GitHub Actions needed).

## Where things live

| To change…                         | Edit                          |
|-----------------------------------|-------------------------------|
| Bio and research interests         | `index.md`                    |
| Name, title, links, nav, topics    | `_config.yml`                 |
| Publications (`selected: true` + `order` → home page; `equal` marks co-first authors) | `_data/publications.yml` |
| Experience / education             | `_data/experience.yml`, `_data/education.yml` |
| Reviewing / AC roles               | `_data/service.yml`           |
| Teaching                           | `_data/teaching.yml`          |
| Photo                              | `assets/img/profile.jpg`      |
| Blog posts                         | `blog/<YYYY-MM-DD-slug>/index.md` (+ images in that folder) |
| Styling                            | `assets/css/main.css`         |

## Writing a blog post

Each post is a folder under `blog/`, holding the text and its images together:

```
blog/
  2026-10-20-my-post-title/
    index.md        # the post
    figure1.png     # images used by the post
```

`index.md` starts with front matter:

```markdown
---
title: "My post title"
date: 2026-10-20
description: One-line summary shown on the blog index.
tags: [post-training]
math: true          # only if the post has equations
published: false    # draft: shows in ./serve.sh preview only; delete this line to publish
---

Text in markdown. Inline math: $$x^2$$. Display math on its own lines between $$ … $$.

![Caption text](figure1.png)
```

The folder name becomes the URL (`/blog/2026-10-20-my-post-title/`). See `blog/2026-10-20-autoresearch-self-evolution-rsi/` for a working example with math and a table.

## Folders you never edit

- `_site/`: the generated website, rebuilt from scratch on every build. GitHub Pages builds its own copy, so this folder is not pushed.
- `vendor/`, `.jekyll-cache/`, `Gemfile.lock`: local preview tooling and caches.

## Preview locally

```bash
./serve.sh        # needs Docker; open http://localhost:4000
```

## Publish on GitHub Pages

1. Create a public repo named **`<your-github-username>.github.io`**.
2. In `_config.yml`, set `url: "https://<your-github-username>.github.io"`.
3. Push:
   ```bash
   git init && git add . && git commit -m "Initial homepage"
   git branch -M main
   git remote add origin git@github.com:<your-github-username>/<your-github-username>.github.io.git
   git push -u origin main
   ```
4. Repo **Settings → Pages → Build and deployment**: Source = *Deploy from a branch*, Branch = `main` / `(root)`.
5. The site appears at `https://<your-github-username>.github.io` within a minute or two.

Optional: a custom domain (e.g. `yangli.ai`) can be set under Settings → Pages → Custom domain.
