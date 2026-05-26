# Going live: ikrconsultancy.com.au

You own the domain. The site is production-ready. This guide takes you from
zero to **live on https://ikrconsultancy.com.au** in about 15 minutes.

You're hosting through **Cloudflare Pages** (free, unlimited bandwidth, fast
Australian edge, automatic HTTPS) and pointing the VentraIP domain at it via
DNS.

> **Why Cloudflare Pages and not Netlify?** Cloudflare Pages has no site
> limits on its free plan, has servers physically in Sydney, Brisbane, and
> Perth (so your site loads instantly for AU clients), and gives you free
> DDoS protection and a CDN out of the box. The folder works on Netlify too
> if you ever want to switch — see "Fallback" at the bottom.

---

## Step 1 — Deploy the site to Cloudflare Pages (5 min)

1. Sign up at **<https://dash.cloudflare.com/sign-up>** (free, no card).
2. In the dashboard, click **Workers & Pages** in the left sidebar.
3. Click **Create application → Pages → Upload assets**.
4. **Project name:** `ikr-consultancy` → **Create project**.
5. Open File Explorer and find the `website` folder
   (`c:\Users\ikary\OneDrive\finance agent\ai_revenue_agent\website`).
6. **Select all files inside the folder** (Ctrl+A) and drag them onto the
   upload zone. _Drag the contents, not the folder itself._
7. Click **Deploy site**. Wait ~30 seconds.
8. Cloudflare gives you a URL like `https://ikr-consultancy.pages.dev` —
   click it to confirm the site loads.

Done. Site is live on a temporary URL. Now we attach your real domain.

---

## Step 2 — Add your custom domain in Cloudflare Pages (2 min)

In your project dashboard:

1. Click the **Custom domains** tab.
2. Click **Set up a custom domain**.
3. Enter `ikrconsultancy.com.au` → **Continue**.
4. Cloudflare will ask whether to use Cloudflare DNS or your existing
   registrar's DNS. Choose **Use my existing DNS provider (VentraIP)** for
   the simplest path.
5. Cloudflare will show you the exact DNS record to add. It will look like:

   `CNAME  ikrconsultancy.com.au  →  ikr-consultancy.pages.dev`

6. Leave that page open — you'll add the record in VentraIP in the next step.
7. Also click **Set up a custom domain** again and add
   `www.ikrconsultancy.com.au` so visitors typing `www.` also work.

---

## Step 3 — Point VentraIP at Cloudflare Pages (5 min)

1. Log in to your VentraIP account at **<https://vip.net.au>**.
2. **My Services → Domain Names →** find `ikrconsultancy.com.au` →
   **Manage**.
3. Open the **DNS** (or "DNS Records") section.
4. **Delete any existing A or CNAME records** for `@` and `www` that point to
   VentraIP's placeholder page. **Leave MX records alone** — those are for
   email, deleting them breaks email.
5. Add these two records:

   **Apex record (the bare domain `ikrconsultancy.com.au`)**

   | Type  | Host / Name | Value                          | TTL  |
   | ----- | ----------- | ------------------------------ | ---- |
   | CNAME | `@`         | `ikr-consultancy.pages.dev`    | 3600 |

   **www subdomain**

   | Type  | Host / Name | Value                          | TTL  |
   | ----- | ----------- | ------------------------------ | ---- |
   | CNAME | `www`       | `ikr-consultancy.pages.dev`    | 3600 |

6. Save the records.

> **CNAME on the apex?** Most hosts can't do this — they need an A record.
> Cloudflare Pages explicitly supports apex CNAMEs (called "CNAME flattening")
> which is one of the reasons it's nicer for this. If VentraIP rejects a
> CNAME on `@`, use an **ALIAS** or **ANAME** record with the same value.

---

## Step 4 — Wait for DNS, confirm HTTPS (5–60 min)

1. DNS changes usually propagate in **10–30 minutes** (rarely up to 24 hours).
   Check progress at **<https://dnschecker.org/#CNAME/ikrconsultancy.com.au>**.
2. Once DNS is pointing to `pages.dev`, Cloudflare's Custom domains page will
   change from "Verifying" to **Active**.
3. Cloudflare auto-issues a free SSL certificate within a few minutes of
   verification. You'll see a green padlock on
   **<https://ikrconsultancy.com.au>**.

That's it — the site is live with HTTPS.

---

## Step 5 — Activate the contact form (1 min, one-time)

The form uses FormSubmit to deliver enquiries to your inbox. It needs a
one-time activation:

1. On the live site, fill in the contact form with a test message and submit.
2. Check the inbox configured in `script.js` (currently
   `ikaryan07@hotmail.com`) for an email from **FormSubmit** with subject
   "Activate your form".
3. Click the **Activate** link in that email.

Every future submission will arrive in your inbox as a normal email.

> When your `hello@ikrconsultancy.com.au` mailbox is ready, change the
> `CONTACT_EMAIL` constant at the top of `script.js`, redeploy, and repeat
> this activation for the new address.

---

## Step 6 — Quick verifications

Once live, double-check:

- [ ] `https://ikrconsultancy.com.au` loads with green padlock
- [ ] `https://www.ikrconsultancy.com.au` works (it auto-redirects to the apex
      thanks to the `_redirects` file in the folder)
- [ ] Mobile view looks clean
- [ ] Contact form submits and arrives in your inbox
- [ ] `https://ikrconsultancy.com.au/robots.txt` loads
- [ ] `https://ikrconsultancy.com.au/sitemap.xml` loads

---

## Step 7 — Submit to Google (2 min, optional but smart)

To show up in Google search faster:

1. Go to **<https://search.google.com/search-console>** → **Add property** →
   **URL prefix** → enter `https://ikrconsultancy.com.au/`.
2. Verify ownership using the **HTML tag** method:
   - Google gives you a `<meta name="google-site-verification" ...>` tag.
   - Paste it into `index.html` inside `<head>`.
   - Redeploy and click **Verify**.
3. In Search Console, **Sitemaps → submit** `sitemap.xml`.

---

## Updating the site later

Any time you change `index.html`, `styles.css`, or `script.js`:

- **Drag-and-drop deploys (easiest):** In your Cloudflare Pages project, go
  to **Deployments → Create deployment**, select all files in `website/`,
  drag them in. Live in ~30 seconds.
- **Git-based deploys (better long-term):** Push this folder to GitHub and
  connect it to Cloudflare Pages. Every commit auto-deploys.

---

## Fallback — if you'd rather use Netlify

The folder is also Netlify-compatible (the `netlify.toml` file in this folder
does the same job as `_headers` + `_redirects` for Netlify).

If your existing Netlify account hit a free-tier limit:
1. Go to **<https://app.netlify.com>** → **Sites**
2. Delete unused old sites (each one: **Site configuration → Danger zone →
   Delete this site**)
3. Then deploy via **Add new site → Deploy manually** and drag the `website`
   folder in
4. DNS at VentraIP becomes `A @ 75.2.60.5` and `CNAME www →
   <yoursite>.netlify.app`

---

## Troubleshooting

| Symptom | Fix |
| --- | --- |
| Domain shows VentraIP's placeholder | DNS hasn't propagated. Wait, or you missed deleting old records in Step 3.4. |
| `CNAME on @ not allowed` in VentraIP | Use an **ALIAS** or **ANAME** record instead with the same value. |
| HTTPS padlock missing | Wait 5 min after DNS connects. In Cloudflare Pages: **Custom domains → click your domain → Retry**. |
| Contact form doesn't email | You skipped Step 5 (FormSubmit activation), or the activation email landed in spam. |
| Email broke after DNS change | You deleted MX records. Restore them from your email provider's setup guide. |

You're set. Welcome to the internet.
