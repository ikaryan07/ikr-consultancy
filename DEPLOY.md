# Going live — the simple way (GitHub Pages)

Cloudflare was painful. **GitHub Pages is simpler** — your site is already on
GitHub, and this guide gets `ikrconsultancy.com.au` pointing at it.

Your DNS is already on Cloudflare (domain Active). You only need to flip a few
switches.

---

## Step 1 — Turn on GitHub Pages (2 min)

1. Open **https://github.com/ikaryan07/ikr-consultancy/settings/pages**
2. Under **Build and deployment**:
   - **Source:** GitHub Actions
3. Go to **Actions** tab on the repo — the deploy workflow should run
   automatically (or click **Run workflow**)
4. When it finishes, your site is live at:
   **https://ikaryan07.github.io/ikr-consultancy/** (temporary URL)

---

## Step 2 — Add custom domain in GitHub (1 min)

Still on **Settings → Pages**:

1. Under **Custom domain**, enter **`ikrconsultancy.com.au`**
2. Click **Save**
3. Tick **Enforce HTTPS** when it becomes available (may take a few minutes)

GitHub will show you which DNS records it needs. The repo already includes a
`CNAME` file for your domain.

---

## Step 3 — Point Cloudflare DNS at GitHub (3 min)

Since your nameservers are already on Cloudflare:

1. **Cloudflare → Websites → ikrconsultancy.com.au → DNS → Records**
2. **Delete** any old A/CNAME records for `@` and `www` pointing to Cloudflare
   Pages/Workers/VentraIP placeholder IPs
3. **Add these records:**

   **Apex (bare domain)**

   | Type | Name | Content           | Proxy |
   | ---- | ---- | ----------------- | ----- |
   | A    | `@`  | `185.199.108.153` | DNS only (grey cloud) |
   | A    | `@`  | `185.199.109.153` | DNS only |
   | A    | `@`  | `185.199.110.153` | DNS only |
   | A    | `@`  | `185.199.111.153` | DNS only |

   **www**

   | Type  | Name  | Content              | Proxy |
   | ----- | ----- | -------------------- | ----- |
   | CNAME | `www` | `ikaryan07.github.io` | DNS only |

   > **Important:** set proxy to **DNS only** (grey cloud, not orange).
   > Orange cloud breaks GitHub Pages SSL.

4. Wait 5–30 minutes, then open **https://ikrconsultancy.com.au**

---

## Step 4 — Activate contact form (1 min)

1. Submit the contact form on the live site once
2. Check **ikrconsultancy1@gmail.com** for FormSubmit activation email
3. Click **Activate**

---

## Updating the site later

Edit files locally → push to GitHub → site updates automatically in ~1 minute.

```bash
cd website
git add .
git commit -m "Update site"
git push
```

---

## If something breaks

| Problem | Fix |
| --- | --- |
| GitHub Pages build failed | **Actions** tab → click failed run → read error |
| Domain shows "DNS check unsuccessful" | Confirm 4 A records + www CNAME in Cloudflare, all **grey cloud** |
| HTTPS not working | Wait 15 min; ensure Cloudflare proxy is **off** (grey) for these records |
| 404 on custom domain | Custom domain saved in GitHub Pages settings? `CNAME` file in repo? |

Forget Cloudflare Workers/Pages — you don't need them for this site.
