# HARNESS — Advanced AI Learning

**A self-directed field manual for advanced AI practice.**

A seven-page static website for people who already use AI and want to understand, build, evaluate, and ship it responsibly. It combines a nine-module curriculum, a 40-source library, a repeatable learning loop, a project-grade capstone, progress tracking, and local field notes. No build step, no dependencies, no tracking.

![HARNESS home page](preview.png)

## At a glance

| Item | Details |
|---|---|
| Pages | Home, Method, Curriculum, Capstone, Library, Notebook, 404 |
| Modules | 9 (1 Foundational, 2 Intermediate, 6 Advanced) |
| Lessons | 36 |
| Curated sources | 40 (5 Courses, 17 Papers, 6 Books, 7 Guides, 5 Tools) |
| Estimated effort | 96 hours, including labs |
| Capstone | 3 project briefs, a 5-row assessment rubric, and a six-week run sheet |
| Learning tracks | AI Engineer, Applied Researcher, AI Product Lead |
| Shared state | `localStorage`, key `harness-ai-v2` |
| Tech | Static HTML, shared CSS, vanilla JavaScript |

## Pages

| Page | File | What it does |
|---|---|---|
| Home | `index.html` | A guided tour of the six-layer system map, three paths, the five-move loop, the curriculum, the library, and the notebook. Includes a live "Your run" summary. |
| Method | `method.html` | The five moves in detail, a weekly cadence, a six-layer failure atlas, four field templates, and operating principles. |
| Curriculum | `curriculum.html` | The full 9-module, 36-lesson curriculum with a track picker, level and prerequisite labels, per-module outcomes, progress checkboxes, field labs, exit criteria, and primary sources. |
| Capstone | `capstone.html` | Three advanced project briefs, an assessment rubric, a six-week delivery schedule, and a final evidence checklist. |
| Library | `library.html` | 40 courses, papers, books, guides, and tools with format filters, instant search, and a three-pass reading protocol. |
| Notebook | `notebook.html` | Progress summary, local field notes, Markdown learning-record export, and local reset. |
| Not found | `404.html` | A styled fallback page for missing URLs on GitHub Pages. |

## Curriculum at a glance

| # | Module | Level | Hours |
|---|---|---|---|
| 00 | The AI systems mindset | Foundational | 6 |
| 01 | How language models actually work | Intermediate | 12 |
| 02 | Context engineering and retrieval | Intermediate | 12 |
| 03 | Agentic systems in the real world | Advanced | 12 |
| 04 | Evals as an engineering discipline | Advanced | 10 |
| 05 | Safety, security, and control | Advanced | 9 |
| 06 | Fine-tuning, distillation, and reasoning | Advanced | 11 |
| 07 | Shipping AI systems that hold up | Advanced | 12 |
| 08 | The portfolio-grade build | Advanced | 12 |

Every module includes four lessons, a field lab, a proof-of-understanding statement, and primary sources. Each also names its depth, its prerequisites, and two concrete outcomes so a working practitioner can jump directly to the layer they need.

## What the site includes

- **A six-layer system map** — intent, context, model, control, evidence, and operations.
- **Three learning tracks.** Selecting a track marks modules as core or elective and updates the recommended module sequence. Track links from the home page preselect the path.
- **A deeper curriculum.** Nine modules and 36 lessons with levels, prerequisites, measurable outcomes, field labs, proof statements, and primary sources.
- **A 40-source library.** Courses, papers, books, guides, and tools with descriptions, tags, format filters, search, and an empty state. Source links open in a new tab.
- **A practical capstone.** Three narrow project briefs—RAG evaluation, a budgeted agent, and a small-model efficiency study—plus a rubric and delivery schedule.
- **A failure atlas.** Six layers mapped to common failure modes, early signals, and first responses.
- **Persistent progress.** Completion is saved in `localStorage` and reflected across pages in the header progress ring, module counts, the home "Your run" panel, and the notebook summary.
- **Field notes.** The notebook autosaves to `localStorage`; the export builds a Markdown learning record locally in the browser.
- **Light and dark themes** that persist across pages. The theme is applied before first paint to avoid a flash.
- **Responsive layout.** A two-row header keeps section navigation reachable on small screens; every page works at narrow widths.
- **Deep links and anchors.** Use links such as `curriculum.html#module-4`, `curriculum.html#lesson-3-2`, or `curriculum.html?track=researcher#paths`.
- **Progressive enhancement.** Curriculum content, capstone briefs, library cards, and method templates are in the HTML. JavaScript adds progress, filtering, note saving, and theme state; pages remain readable without it.

## Repository contents

| Path | Purpose |
|---|---|
| `index.html` | Home page. |
| `method.html` | The method, cadence, failure atlas, templates, and principles. |
| `curriculum.html` | Track picker and full curriculum. |
| `capstone.html` | Project briefs, rubric, schedule, and evidence checklist. |
| `library.html` | Filterable and searchable source library. |
| `notebook.html` | Progress, notes, export, and reset. |
| `404.html` | Custom not-found page used automatically by GitHub Pages. |
| `assets/style.css` | Shared styles, theme variables, and responsive rules. |
| `assets/app.js` | Shared interactions: theme, progress, tracks, filters, notes, export. |
| `assets/data.js` | Curriculum, source, track, and method data used by the interactive features. |
| `assets/favicon.svg` | Site icon. |
| `preview.png` | Screenshot used in this README. |
| `.github/workflows/pages.yml` | Optional GitHub Actions workflow that deploys the site. |
| `.nojekyll` | Tells branch-based GitHub Pages not to run Jekyll. |
| `robots.txt` | Allows search engines to index the site. |
| `.gitignore` | Ignores common OS and editor files. |
| `LICENSE` | MIT license. |

## Run locally

Serve the folder from its root:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000/`.

Use a local server for testing. Navigation also works when opening files directly, but some browsers isolate `localStorage` for `file://` pages, which can stop progress from carrying across pages. Progress, theme, and notes are stored per browser origin.

All internal links and assets are relative, so the site works from a GitHub Pages project subpath such as `https://username.github.io/harness/`.

## Publish with GitHub Pages

`index.html` is at the repository root and the site needs no build step. Choose one of the deployment methods below.

### Option A — GitHub Actions (workflow included, recommended)

1. Create a repository on GitHub and push this folder so that `index.html` is at the repository root. The default branch should be `main`. See [Push from your machine](#push-from-your-machine).
2. In the repository, open **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
3. Open **Actions**, select **Deploy static site to Pages**, and click **Run workflow**. Pushing another commit to `main` also triggers a deployment.

When the run finishes, the site is available at:

```text
https://YOUR_USERNAME.github.io/REPO_NAME/
```

If the repository is named `harness`, the site is available at `https://YOUR_USERNAME.github.io/harness/` instead. If the repository is named `YOUR_USERNAME.github.io`, it is available at `https://YOUR_USERNAME.github.io/`.

The workflow in `.github/workflows/pages.yml` uses the official GitHub Pages actions, requests `pages: write` and `id-token: write`, and exposes the deployed URL through the `github-pages` environment.

If your default branch is `master`, update the `branches` list in `.github/workflows/pages.yml` or rename the branch to `main`.

### Option B — Deploy from a branch (no Actions required)

1. Push this folder to your repository, keeping `index.html` at the root.
2. In the repository, open **Settings → Pages → Build and deployment**.
3. Set **Source** to **Deploy from a branch**.
4. Select branch **main** and folder **/(root)**, then click **Save**.

The included `.nojekyll` file prevents Jekyll processing. `404.html` at the root is picked up automatically for missing URLs. If you choose this method, you can delete `.github/workflows/pages.yml` to avoid unnecessary workflow runs.

### Notes

- The site is static; the first deployment may take a minute or two.
- No secrets, environment variables, or build commands are needed.
- Public repositories can use GitHub Pages on the free plan. Private repositories require a plan that supports Pages.
- To use a custom domain, add it under **Settings → Pages → Custom domain** and follow GitHub's DNS instructions.
- Keep `index.html` directly at the repository root. Do not upload a parent folder that wraps the site in an extra directory.

## Push from your machine

Run these commands from inside this folder so `index.html` ends up at the repository root:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
git push -u origin main
```

Create the empty repository on GitHub first when using the HTTPS remote above. If you use the GitHub CLI, you can replace the last three lines above (`git branch`, `git remote add`, and `git push`) with this one-liner after the initial commit:

```bash
gh repo create harness --public --source=. --remote=origin --push
```

## Customize the site

- `assets/style.css` contains the palette, type, layout, and responsive rules. Theme values live at the top of the file.
- `assets/app.js` handles shared behavior: theme switching, progress counts, track selection, lesson checkboxes, library filters, notes, and Markdown export.
- `assets/data.js` holds the module, lesson, source, track, and method data that powers the interactive logic and was used to pre-render the HTML. If you add or remove lessons or sources, update the matching HTML and this file so progress, filters, and the exported record stay in sync.
- The HTML pages are pre-rendered and intentionally compact — every page is under 50 KB. Shared assets are cached across pages.
- No rebuild is required after an edit. Commit and push to trigger a fresh deployment.
- The site loads no external fonts, images, or third-party scripts. External links open only when clicked.

## Data and privacy

- Progress, theme preference, and field notes are stored in `localStorage` under the key `harness-ai-v2`.
- Progress is shared across pages in the same browser origin.
- Nothing is sent to a server. There are no accounts, analytics, cookies, or third-party scripts.
- Use **Notebook → Reset local data** to clear progress, notes, and preferences.

## Credits and license

The library and primary-source sections link to third-party courses, papers, books, and guides. Those works and their trademarks belong to their respective authors and publishers.

The site code and copy in this repository are released under the [MIT License](LICENSE). Replace `LICENSE` if you prefer a different license before publishing.
