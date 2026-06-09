# IKR Consultancy — marketing site

A standalone, no-build, single-page website for IKR Consultancy. Pure HTML,
CSS, and a small amount of vanilla JS. Drop it on any static host.

## Files

- `index.html` — the page (hero, services, work, process, about, contact)
- `styles.css` — all styling (responsive, modern, dark-accent palette)
- `script.js` — sticky nav, mobile menu, scroll reveal, contact form
- `favicon.svg` — IKR lettermark favicon
- `robots.txt`, `sitemap.xml` — SEO basics
- `_headers`, `_redirects` — Cloudflare Pages config (security headers, www→apex redirect)
- `netlify.toml` — Netlify-equivalent config, in case you deploy there
- `DEPLOY.md` — production deploy guide

## Preview locally

From this folder:

```bash
python -m http.server 5500
```

Then open <http://127.0.0.1:5500>.

## Deploy (Cloudflare Pages from GitHub)

If the build **failed**, fix these settings in Cloudflare → your project →
**Settings → Builds & deployments**:

| Setting | Value |
| --- | --- |
| Production branch | **`master`** (not `main`) |
| Framework preset | **None** |
| Build command | **`exit 0`** |
| Build output directory | **leave blank** |

Then **Deployments → Retry deployment**.

This repo includes `wrangler.toml` so Cloudflare knows it's a static site
with no build step.

For the full domain + DNS guide, see [`DEPLOY.md`](./DEPLOY.md).

## Customising

- **Contact email / phone**: search for `ikrconsultancy1@gmail.com` and
  `0477 271 098` / `tel:+61477271098` in `index.html`. Email is also
  defined once at the top of `script.js` as `CONTACT_EMAIL`.
- **Colours**: change the brand tokens at the top of `styles.css`
  (`--brand`, `--brand-2`, `--accent`).
- **Copy**: edit `index.html` directly — every section is clearly
  commented (`<!-- ===== Services ===== -->`, etc.).
- **Add real projects**: the "What we build" section uses generic
  project types. Swap each `.work-card` for a real client/case study
  when you have them.
- **Contact form email**: change `CONTACT_EMAIL` at the top of `script.js`.
  The form sends via [FormSubmit](https://formsubmit.co) (free, no backend).
  **One-time setup:** submit the form once after deploy, then click the
  activation link FormSubmit sends to that inbox. After that, every
  submission arrives as a normal email.

## Notes

This site lives inside the `ai_revenue_agent` repo but is **completely
independent** of the FastAPI app in the parent folder. It can be deployed
to its own domain (e.g. `ikrconsultancy.com.au`) without touching the
audit tool.
