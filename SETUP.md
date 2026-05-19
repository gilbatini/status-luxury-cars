# Quick setup — GitHub + Claude Code Web

You have the project files. Here's the path to a live repo with Claude Code Web wired up.

## 1. Initialize git and push to GitHub

```bash
cd status-luxury-cars

git init
git add .
git commit -m "feat: initial Status Luxury Cars site

- Vanilla HTML/CSS/JS structure
- Fleet data in cars.json
- Responsive (tablet + mobile breakpoints)
- Higgsfield AI generated car imagery
- Vercel-ready static deploy"

# Create the repo on github.com first, then:
git branch -M main
git remote add origin git@github.com:gilbatini/status-luxury-cars.git
git push -u origin main
```

## 2. Deploy to Vercel

The fastest path:

```bash
npm i -g vercel
vercel
```

Pick the project, hit enter through every prompt. Production URL appears in seconds.

Or in the browser: <https://vercel.com/new> → import `gilbatini/status-luxury-cars`.

## 3. Open in Claude Code Web

Go to <https://claude.ai/code> and connect the GitHub repo. Once it's open, Claude will read `CLAUDE.md` automatically and follow the conventions defined there.

Good first prompts to try:

- _"Add a Lamborghini Huracán to the fleet."_
- _"Make the hero headline smaller on tablet — it's wrapping awkwardly."_
- _"Add a 'Languages' section to the footer with English, Luganda, Swahili."_
- _"Write the missing /membership page in the same tone as the rest of the site."_

## 4. (Optional) Custom domain

Once on Vercel:

```bash
vercel domains add statuslux.co.ug
```

DNS lives on Namecheap (your preferred registrar). Add the records Vercel shows you and the domain attaches in minutes. Zoho Mail can be configured alongside it for `hello@statuslux.co.ug`.

---

**Repo name suggestion:** `status-luxury-cars` (kebab-case, matches your other repos like `abientot-erp`).
**Branch model:** `main` for production. Branch per feature.
