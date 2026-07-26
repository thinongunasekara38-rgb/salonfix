# Salon Fix — Hosting & Domain Guide

Everything you need to take this site live. The whole site is **static** (HTML/CSS/JS + images, 2.7 MB) — no server, no database, no build step. That means the best hosting for it is **free**.

---

## Part 1 — Choose a host

| Option | Cost | Best for | Difficulty |
|---|---|---|---|
| **Netlify** ⭐ recommended | Free forever | Drag-and-drop, free SSL, global CDN | ★☆☆ |
| **Vercel** | Free forever | Same as Netlify, great CLI | ★☆☆ |
| **Cloudflare Pages** | Free forever | Fastest in South Asia, unlimited bandwidth | ★★☆ |
| **GitHub Pages** | Free forever | If you already use Git | ★★☆ |
| **Sri Lankan cPanel host** (Provider.lk, LankaHost, SriLankaHosting) | ~Rs. 3,000–8,000/yr | Local support, local billing, bundled .lk domain | ★★☆ |

> **My recommendation:** Netlify (free) for hosting + buy the `.lk` domain from a Sri Lankan registrar. You get world-class speed for free and still keep a local domain. If you'd rather pay one local company for everything and phone them when something breaks, use a Sri Lankan cPanel host instead.

---

## Part 2 — Deploy (pick ONE)

### Option A — Netlify Drop (easiest, ~3 minutes)

1. Zip the **contents** of the `salon-fix` folder (not the folder itself — `index.html` must be at the top level of the zip).
2. Go to **https://app.netlify.com/drop**
3. Drag the zip onto the page. It deploys instantly.
4. You get a URL like `salon-fix-a1b2c3.netlify.app` — already live with HTTPS.
5. Create a free account to keep it permanently, then rename it under **Site configuration → Change site name**.

To update later: drag a new zip onto the same site under **Deploys**.

### Option B — Netlify + GitHub (best long-term)

```bash
cd salon-fix
git init
git add .
git commit -m "Salon Fix website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/salon-fix.git
git push -u origin main
```

Then on Netlify: **Add new site → Import an existing project → GitHub → select the repo**.
- Build command: *(leave empty)*
- Publish directory: `.`

Now every `git push` auto-deploys. The included `netlify.toml` handles caching and security headers automatically.

### Option C — Vercel

```bash
npm i -g vercel
cd salon-fix
vercel
# answer the prompts, then:
vercel --prod
```

The included `vercel.json` is picked up automatically.

### Option D — Cloudflare Pages

1. Push to GitHub (as in Option B).
2. Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git**.
3. Framework preset: **None**. Build command: empty. Output directory: `/`.

### Option E — cPanel / Sri Lankan shared hosting

1. Log into cPanel → **File Manager** → open `public_html`.
2. Delete any default files (`index.html`, `default.php`).
3. Upload a zip of the site contents → right-click → **Extract**.
4. Confirm the structure is:
   ```
   public_html/
   ├── index.html
   ├── .htaccess
   └── assets/
   ```
5. In cPanel → **SSL/TLS Status** → run **AutoSSL** to get a free Let's Encrypt certificate.

The included `.htaccess` forces HTTPS, strips `www`, enables gzip and sets caching.

> **Note:** File Manager sometimes hides `.htaccess`. Enable **Settings → Show Hidden Files** in the top-right of File Manager.

---

## Part 3 — Get a domain

### Recommended names
Check availability in this order:
1. `salonfix.lk`
2. `salonfix.com`
3. `salonfixmatara.lk`
4. `salonfix.com.lk`

### .lk domain pricing (Sri Lanka)
`.lk` domains are sold by the **LK Domain Registry (nic.lk)** and its accredited resellers. Prices vary by category — a normal name like `salonfix.lk` falls under **Economy (CAT2)**, and `salonfix.com.lk` under **Budget (CAT3)**, which is far cheaper.

| Type | Approx. price/year |
|---|---|
| `salonfix.com.lk` (CAT3 – Budget) | ~Rs. 900 – 1,000 [4](https://www.provider.lk/lk-domain-registration/) |
| `salonfix.lk` (CAT2 – Economy) | ~Rs. 3,500 – 5,000 [5](https://www.lankahost.lk/lk-domain-registration/sri-lanka-lk-domain-price-list) |
| `salonfix.lk` + all second-levels (CAT1 – Standard) | ~Rs. 7,000 – 8,000 [4](https://www.provider.lk/lk-domain-registration/) |

Multi-year registration gets discounts (roughly 5% for 2 years, 20% for 5 years, 40% for 10 years) [1](https://www.srilankahosting.lk/lk-domain-registration).

**Where to buy `.lk`:**
- **nic.lk** — the official registry, buy direct
- **Provider.lk** — bundles free hosting with a `.lk` domain [4](https://www.provider.lk/lk-domain-registration/)
- **LankaHost.lk** [3](https://www.lankahost.lk/lk-domain-registration)
- **SriLankaHosting.lk** [1](https://www.srilankahosting.lk/lk-domain-registration)

> `.lk` registration requires a local contact and sometimes business documents (BR certificate). Have your NIC or Business Registration handy.

**Where to buy `.com`** (cheaper, ~$10–15/yr, instant): Cloudflare Registrar (at-cost, no markup), Namecheap, or Porkbun.

---

## Part 4 — Connect the domain to your host

### On Netlify
1. **Site configuration → Domain management → Add a domain** → type `salonfix.lk`.
2. Netlify shows you DNS records. Choose one approach:

**Approach 1 — Netlify DNS (simplest):** Netlify gives you 4 nameservers, e.g.
```
dns1.p03.nsone.net
dns2.p03.nsone.net
dns3.p03.nsone.net
dns4.p03.nsone.net
```
Log into your domain registrar → **Nameservers** → replace theirs with these four.

**Approach 2 — Keep your registrar's DNS:** add these records at your registrar:

| Type | Name / Host | Value | TTL |
|---|---|---|---|
| A | `@` | `75.2.60.5` | 3600 |
| CNAME | `www` | `YOUR-SITE.netlify.app` | 3600 |

3. Wait for propagation (usually 15 min – 2 hours; can take up to 48h for `.lk`).
4. Back on Netlify → **Domain management → HTTPS → Verify DNS configuration → Provision certificate**. SSL is free and automatic.

### On Vercel
Project → **Settings → Domains → Add**. Vercel gives you:

| Type | Name | Value |
|---|---|---|
| A | `@` | `76.76.21.21` |
| CNAME | `www` | `cname.vercel-dns.com` |

### On cPanel hosting
If you bought the domain *from the same company*, they'll link it for you — just ask support.
If the domain is elsewhere, get the **nameservers** from your host's welcome email (e.g. `ns1.lankahost.lk`, `ns2.lankahost.lk`) and set them at your registrar.

### Verify it worked
```bash
# check DNS has propagated
nslookup salonfix.lk
dig salonfix.lk +short
```
Or use **https://dnschecker.org** to see propagation worldwide.

---

## Part 5 — After you go live (important)

### 1. Update the URLs in your files
Search and replace `https://salonfix.lk/` with your real domain in:
- `index.html` → the `<link rel="canonical">` tag and the JSON-LD `url` field
- `sitemap.xml` → the `<loc>` tag
- `robots.txt` → the `Sitemap:` line
- `netlify.toml` → the www redirect

### 2. Make the contact form actually send email
Right now the form validates and *simulates* sending — no email is delivered. Pick one:

**Formspree** (easiest, free tier 50 submissions/month)
1. Sign up at formspree.io, create a form, copy your endpoint ID.
2. In `index.html`, change:
   ```html
   <form id="bookingForm" novalidate>
   ```
   to
   ```html
   <form id="bookingForm" novalidate action="https://formspree.io/f/YOUR_ID" method="POST">
   ```
3. In `assets/js/main.js`, find the `f.addEventListener('submit', ...)` block and replace the `setTimeout(...)` simulation with:
   ```js
   fetch(f.action,{ method:'POST', body:new FormData(f), headers:{Accept:'application/json'} })
     .then(r=>{
       label.textContent='Request Sent ✓';
       status.textContent='Thank you! We’ll confirm your appointment shortly.';
       gsap.to(status,{opacity:1,duration:.5}); confetti(); f.reset();
     })
     .catch(()=>{ label.textContent='Try again'; });
   ```

**Netlify Forms** (free, only on Netlify — no JS changes needed for basic use)
Add `data-netlify="true"` and a hidden `form-name` input to the `<form>` tag:
```html
<form id="bookingForm" name="booking" method="POST" data-netlify="true" novalidate>
  <input type="hidden" name="form-name" value="booking" />
```
Submissions appear in your Netlify dashboard and can email you.

**WhatsApp** (zero setup, very effective in Sri Lanka)
Replace the submit handler with a link that opens WhatsApp pre-filled:
```js
const text = encodeURIComponent(`Booking request\nName: ${name}\nPhone: ${phone}\nService: ${service}`);
window.open(`https://wa.me/94712488888?text=${text}`,'_blank');
```

### 3. Claim & link your Google Business Profile
Your GBP link is already embedded throughout the site. In your [Google Business Profile](https://maps.app.goo.gl/1Mw66NvrxPf6r2Zn8) dashboard, add the new website URL to the **Website** field. This is the single biggest local-SEO win for a Matara salon.

### 4. Submit to Google
- **Google Search Console** (search.google.com/search-console) → add property → verify via DNS TXT record → submit `sitemap.xml`.
- Ask happy clients to leave Google reviews — it drives the map ranking.

### 5. Add analytics (optional)
Free and privacy-friendly: **Cloudflare Web Analytics** or **Plausible**. Paste the script before `</body>` in `index.html`.

---

## Part 6 — Costs summary

| Item | Cost |
|---|---|
| Hosting (Netlify/Vercel/Cloudflare) | **Rs. 0** |
| SSL certificate | **Rs. 0** (automatic) |
| `salonfix.com.lk` domain | ~Rs. 900/yr |
| `salonfix.lk` domain | ~Rs. 3,500–5,000/yr |
| `salonfix.com` domain | ~Rs. 3,000/yr (~$10) |
| Formspree / Netlify Forms | **Rs. 0** on free tier |
| **Total realistic first year** | **~Rs. 900 – 5,000** |

If you go with a Sri Lankan cPanel host instead, add ~Rs. 3,000–6,000/yr for hosting.

---

## Quick-start checklist

- [ ] Zip the site contents (index.html at top level)
- [ ] Drop it on app.netlify.com/drop → live in 3 minutes
- [ ] Check availability of `salonfix.lk` at nic.lk
- [ ] Buy the domain (have NIC/BR ready for `.lk`)
- [ ] Add the domain in Netlify → set nameservers or A/CNAME records
- [ ] Wait for DNS, then provision the free SSL certificate
- [ ] Replace `salonfix.lk` placeholders in index.html, sitemap.xml, robots.txt
- [ ] Connect the contact form (Formspree / Netlify Forms / WhatsApp)
- [ ] Add the website URL to your Google Business Profile
- [ ] Submit sitemap to Google Search Console
