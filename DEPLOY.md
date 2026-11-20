# Deploying to Hostinger

The site is fully static. `npm run build` writes everything to `dist/`, including the
`.htaccess` (HTTPS, www → bare domain, 404 page, caching, compression), `robots.txt`
and `sitemap.xml`. No Node.js and no database are needed on the server.

## Option A: automatic, through Git (recommended)

On every push to `main`, the GitHub Action in `.github/workflows/deploy.yml` builds the
site and force-pushes the contents of `dist/` to a branch called **`hostinger`**.
Hostinger pulls that branch into `public_html`.

One-time setup in hPanel:

1. **Websites → elachiri.com → Advanced → Git**.
2. Repository: `https://github.com/le3shiri/elachiri-portfolio.git`
   Branch: **`hostinger`**
   Install path: leave **empty** (deploys to `public_html`).
   If hPanel refuses because `public_html` is not empty, back up and remove the old site
   files first (keep nothing from the old site you still need).
3. Click **Create**, then **Deploy** once.
4. Turn on **Auto deployment**. hPanel shows a webhook URL. Add it on GitHub:
   repo **Settings → Webhooks → Add webhook**, paste the URL, content type
   `application/json`, event *Just the push event*. Every new build then goes live
   on its own.
5. **SSL**: in hPanel → Security → SSL, make sure the certificate is active
   (the `.htaccess` forces HTTPS).

Day-to-day: edit, commit, `git push`. GitHub builds, Hostinger pulls.

## Option B: manual upload

```bash
npm ci
npm run build
```

Upload the **contents** of `dist/` (not the folder itself) into `public_html` with
hPanel's File Manager or FTP. Hidden files must be included: make sure `.htaccess` is
uploaded (File Manager → Settings → show hidden files).

## After the first deploy

- Open `https://elachiri.com`, `/work`, `/about`, `/lab`, `/contact` and one case study.
- Open a wrong URL such as `/nope`: the custom 404 page should show.
- Submit `https://elachiri.com/sitemap.xml` in Google Search Console.

## Changing the domain

The domain appears in `astro.config.mjs` (`site`), `src/data/site.ts` and
`public/robots.txt`. Change all three if the site moves.
