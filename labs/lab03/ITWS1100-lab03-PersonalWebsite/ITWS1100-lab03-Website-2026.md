# Lab 03: Build Your Personal Website

**Course:** ITWS 1100 · **Due:** EoD on the next class day  _(see the LMS assignment panel for specifics)_

---

## DevOps & Lab Setup

1. **Start on a new branch.** In GitHub Desktop choose _Current Branch → New Branch_, name it `lab03`, and base it on `main`. All of your work for this lab happens on this branch.
2. Your website lives at the **root of your `iit` folder** — this is your personal server's web root. Keep individual lab work (like your resume) in its proper folder according to your site map.
3. Include a `README.md` and your Information Architecture (IA)/Site map outline from class.
4. Open your repo in VS Code (use GitHub Desktop).
5. As you work, GitHub Desktop shows your changes on the left. **Commit and push to your `lab03` branch regularly.**
6. Test locally with the Live Preview extension (`ms-vscode.live-server`).
7. When ready, deploy to your Azure instance: start it, pull your changes, and test at `FQDN/iit/index.html`.

## Lab Instructions

1. Create a personal Intro-to-ITWS website and deploy it to your personal web server. Your site lives in the `iit` folder, the root of your personal web pages. (Refer to the Lab 1 tutorials if you need to get started.)
2. Structure your site with a consistent **header, navigation menu, content area, and footer** across all pages. Keep all resources (CSS, images, etc.) in appropriate subfolders.
3. Required pages:
   - `index.html` — your landing (home) page; build on your Lab 1 file to reflect your personal _brand_. **Note: this is the Hello World page you made in Lab 1**.
   - `labs.html` (or `projects.html`) — a page introducing your labs/projects, placed in a *subfolder* per your IA. (do not put this file in your root)
   - A landing page for each lab — **starting with your resume (Lab 02)** — with a short intro and a link to the solution. 
4. Populate your labs/projects page with links to your work, starting with your resume. Add new landing pages as you complete more labs.
5. Only these files belong in your `iit` root: `index.html`, `.htaccess`, `README.md`, phpmyadmin, and your subfolders.
6. **Security must be enabled** for your `iit` site — unsecured sites lose points.
7. An [HTML5 template](iit-html5-template.html) is provided to help you get started.

## Guidelines

- Keep your CSS in an external stylesheet  — **no inline styles**, and no stray files in your web root.
- **Do not use tables for layout, and do not use CSS frameworks.** Use semantic HTML with CSS **Flexbox or Grid**.
- Use proper indentation, valid markup, and a `<title>` on _every_ page (see the HTML/CSS lecture notes).
- **Write your own HTML and CSS by hand for this lab — no AI code generators (Copilot, ChatGPT, etc.).** We start using AI deliberately later in the semester; first you need to be able to read and judge what it produces.
- Reference the web freely: [W3Schools](https://www.w3schools.com/), [HTML Validator](https://validator.w3.org/), [CSS Validator](https://jigsaw.w3.org/css-validator/).

## Rubric

Graded on the following (100 points; creativity is rewarded):

| Criterion | Points |
| --- | --- |
| Validity | 10 |
| Indentation & Formatting | 10 |
| Completeness | 50 |
| Quality / Creativity | 30 |

## Submission

1. This lab is due by the date specified in the LMS assignment panel.
2. Update the `README.md` in your `iit` root with comments about your site. Lab 3-specific notes go in a `README.md` in your Lab 3 folder, with justifications for your chosen methods/styles and the working URL (`FQDN/iit`) to your site. **Remove any passwords carried over from Lab 1.**
3. Commit and push your Lab's branch, then deploy to your Azure instance and confirm your site loads at `FQDN/iit/index.html`.
4. Make sure to commit and merge your branch before the due date/time.  The system will pull you repo at that time automatically.
5. Ensure you have a copy of your `iit` folder in three places: your local machine, your GitHub repository, and your Azure instance.
6. **Do not delete this lab's branch** until you have received your grade.

---

> **Tip:** Be creative! This website is your professional presence — make it stand out and reflect your interests and skills.
