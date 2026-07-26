# Salon Fix — Premium Animated Salon Website (v2)

Fully scroll-driven, cinematic one-page website for **Salon Fix**, a beauty salon in Matara, Sri Lanka.

## Run it
Open `index.html` directly, or serve locally for best results:

```bash
cd salon-fix
python3 -m http.server 8080
# → http://localhost:8080
```

## Structure
```
salon-fix/
├── index.html            # full markup + SEO/schema.org
├── assets/
│   ├── css/style.css     # luxury design system
│   ├── js/main.js        # all animations + content data
│   └── img/              # 10 AI-generated salon photographs
└── README.md
```


## v2 upgrades
- **WebGL hero** (`assets/js/webgl.js`) — custom GLSL shader: liquid-gold fbm displacement, mouse ripple, chromatic aberration, gold grade, grain. Silent `<img>` fallback if WebGL is unavailable.
- **Manifesto section** — word-by-word colour scrub tied to scroll position.
- **Services as an interactive index** — hover reveals a floating cursor-tracked preview image; List/Grid toggle; click pre-fills the booking form.
- **Sticky stacking "Why Us" cards** — each card pins and the one beneath scales/blurs away.
- **Before/After drag slider** with animated auto-sweep on entry.
- **Scroll-velocity physics** — the ticker speeds up/reverses with scroll direction; cards skew with momentum.
- **Two-step booking form** with service chips, progress bar and a gold spark burst on submit.
- **Nav auto-hide**, side section dots, live section counter, Open/Closed badge (Sri Lanka time), sticky mobile CTA bar, gallery category filtering.

## Stack
HTML5 · Tailwind CSS (CDN) · Vanilla JS · GSAP 3 + ScrollTrigger · Lenis smooth scroll · SplitType · Swiper 11

## Animations included
Loading screen with counter + curtain wipe · Lenis full-page smooth scroll · scroll progress bar · char-level split-text reveals · image clip-path mask reveals + zoom · multi-layer parallax (hero, gallery, ambient auras) · pinned horizontal "Inside the Studio" scroller · zoom-in Why-Choose-Us section · individually staggered service cards with cursor spotlight · animated counters · Swiper auto-slide testimonials · canvas gold particles · floating shapes · magnetic buttons · custom cursor with contextual labels · gallery lightbox (keyboard + arrows) · animated form validation.

## Editing content
All copy lives in data arrays at the top of `assets/js/main.js`:
- `SERVICES` — 12 service cards `[title, icon, description]`
- `WHY` — 6 why-choose-us cards
- `GALLERY` — `[image, title, tag]` (feeds masonry, horizontal scroller and lightbox)
- `REVIEWS` — `[name, service, text]`

Icons are inline SVG paths in the `ICONS` object. Brand colours are in `tailwind.config` inside `index.html` and `:root` in `style.css`.

## Notes
- The contact form is front-end only (validated + simulated send). Connect it to Formspree, EmailJS or your backend by replacing the `setTimeout` block in `buildForm()`.
- Images are AI-generated placeholders — swap in real salon photography at the same paths.
- Respects `prefers-reduced-motion`; lazy-loads images; fully keyboard accessible.
