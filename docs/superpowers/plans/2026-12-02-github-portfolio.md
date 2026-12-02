# GitHub Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox syntax for tracking.

**Goal:** Create a GitHub Pages-ready Korean portfolio with career evidence, an illustrated GraphRAG case study, and an interactive fixture demo.

**Architecture:** Three static HTML pages share a stylesheet and optional browser behavior. The demo consumes a local JSON file. All references to deployed files are relative.

**Tech Stack:** HTML, CSS, JavaScript, GitHub Pages

**Spec:** [GitHub portfolio design](../specs/2026-12-02-github-portfolio-design.md)

## Global Constraints

Use public project visuals and aggregated career results. Clearly label fixture data. Keep builds dependency-free and the repository local until publication is requested.

## Review Focus

- Site links and assets must resolve when the root is served under a repository subpath.
- Real screenshots, evaluated answers and fixture results need clear source labels.
- Narrow mobile screens should have no horizontal document scrolling.
- The demo must support changing a question, opening source excerpts, and resetting to its initial state.
- The portfolio must remain usable with the keyboard and reduced-motion settings.

### Task 1: Page shell and career portfolio

- [x] Build `index.html` and `assets/site.css` with responsive navigation, career stories, and GraphRAG links.
- [x] Add the actual app preview in `assets/media/`.
- [x] Verify page sections, relative navigation, responsive rendering, and the documented scope of career metrics.

### Task 2: GraphRAG case study

- [x] Build `projects/graphrag/index.html` with recorded media, architecture, data model, decisions, contributions, and evaluation.
- [x] Add `assets/site.js` to support image zoom and keyboard dismissal.
- [x] Verify all referenced media and official evaluation counts, labels, and scope.

### Task 3: Demo, local proof and handoff

- [x] Build `demos/graphrag/index.html`, `demo.js`, and `scenarios.json` with the three scenario types in the design.
- [x] Verify switching, evidence expansion, and reset of fixture results.
- [x] Validate internal links, relative deployment paths, and desktop/mobile layouts. Add `README.md` and `.nojekyll`.
- [x] Commit the verified, publishable files in the new local repository.

## Verification

- All relative link and media targets resolved under a GitHub Pages subpath.
- Browser checks passed at 320, 390, 768, and 1024 CSS pixels on all three pages.
- All three H.264 recordings played; image zoom restored focus after Escape.
- All three fixture routes, source expansion, and reset worked in the browser.
