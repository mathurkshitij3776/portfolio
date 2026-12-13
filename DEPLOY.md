# Deploy this portfolio to Vercel (free)

## 1. Files to copy to the other PC

Copy only these (keep the same structure):

```
port/
├── index.html
├── styles.css
├── config.js            (edit this: role FOCUS, resumes, links, screenshots)
├── preview.png
├── script.js
├── vercel.json
├── .vercelignore        (hidden file: starts with a dot)
├── resumes/
│   ├── kshitij-mathur-ai-engineer.pdf
│   ├── kshitij-mathur-ai-business-analyst.pdf
│   └── kshitij-mathur-business-analyst-product.pdf
└── resumes-new/         (LaTeX sources; not uploaded to the site)
```

All of these are inside `portfolio.zip`. Unzip it and you have the whole folder.

You do NOT need: `.playwright-mcp/`, the original `Resume_*.pdf` files, `portfolio-original-2026-11-27.zip`, or this `DEPLOY.md`.

Before uploading, set `FOCUS` in `config.js` to the role visitors should see first.

Preview: double-click `index.html` and it opens in the browser. There is no build step and nothing to install.

---

## 2. Option A: GitHub + Vercel (no installs, auto-updates)

1. Go to https://github.com and sign in (or sign up, free).
2. Click **+ → New repository**. Name it `portfolio`, leave it Public, then click **Create repository**.
3. On the new repo page, click **"uploading an existing file"**.
4. Drag in **all files and the `resumes` folder** from the list above, then click **Commit changes**.
   - If `.vercelignore` doesn't show in File Explorer, turn on View → Show → Hidden items. It's optional on GitHub anyway.
5. Go to https://vercel.com/signup, choose the **Hobby (free)** plan, and pick **Continue with GitHub**.
6. Click **Add New… → Project**, find `portfolio`, then click **Import**.
7. Use these settings:
   - Framework Preset: **Other**
   - Root Directory: `./`
   - Build Command / Output Directory: leave empty
8. Click **Deploy**. In about 30 seconds you get a link like `https://portfolio-xxxx.vercel.app`.

**To update later:** edit or upload the changed files on GitHub. Vercel redeploys automatically.

---

## 3. Option B: Vercel CLI (from the terminal)

1. Install **Node.js LTS** from https://nodejs.org (one-time per PC).
2. Open PowerShell and run:

```powershell
npm install -g vercel
cd "C:\path\to\port"      # the folder with index.html
vercel login              # opens the browser; sign in with GitHub, Google or email
vercel                    # first deploy: answer the prompts (see below)
vercel --prod             # publish to your live URL
```

Prompt answers for the first `vercel` run:
- Set up and deploy? → **Y**
- Which scope? → your account
- Link to existing project? → **N**
- Project name? → `kshitij-mathur` (this becomes `kshitij-mathur.vercel.app` if it's free)
- In which directory is your code located? → `./`
- Modify settings? → **N**

**To update later:** run `vercel --prod` again from the same folder.

---

## 4. After it's live

- **Nicer URL:** Vercel → your project → **Settings → Domains**. You can rename the `*.vercel.app` name or add your own domain (e.g. `kshitijmathur.com`, bought separately).
- **Test on your phone:** open the link, then try the Email, WhatsApp and Call buttons and the contact form.
- **Share it:** put the link on your LinkedIn (Featured section and Contact info), your resumes, and your GitHub profile.
