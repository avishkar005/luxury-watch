# ORRERY — Luxury Watch Homepage

> Web Developer Intern Assignment  
> Luxury Watch Brand Homepage (Richard Mille Inspired)

---

## Project Structure

```
luxury-watch/
├── index.html          ← Main HTML file
├── css/
│   └── style.css       ← All styles (variables, responsive, animations)
├── js/
│   └── main.js         ← JavaScript (clock, slider, scroll effects, theme)
└── README.md
```

---

## Running Locally

### Option 1 — VS Code Live Server (Recommended)
1. Install the **Live Server** extension in VS Code
2. Open the `luxury-watch/` folder in VS Code
3. Right-click `index.html` → **Open with Live Server**
4. Opens at `http://127.0.0.1:5500`

### Option 2 — Python (No install needed)
```bash
cd luxury-watch
python3 -m http.server 8080
```
Open `http://localhost:8080` in your browser.

### Option 3 — Node.js serve
```bash
npm install -g serve
serve luxury-watch
```
Open the URL shown in the terminal.

---

## Deploying Live

### Netlify (Drag & Drop — fastest)
1. Go to [netlify.com](https://netlify.com) and log in
2. Drag the entire `luxury-watch/` folder into the Netlify dashboard
3. Live URL generated instantly — share it

### GitHub Pages
```bash
# Push to GitHub first, then:
# Settings → Pages → Source: main branch / root folder
```

### Vercel
```bash
npm install -g vercel
cd luxury-watch
vercel
```
Follow the prompts — live URL in ~30 seconds.

---

## Features Implemented

| Requirement | Status |
|---|---|
| Sticky transparent header | ✅ |
| Navigation + search icon | ✅ |
| Mobile hamburger menu | ✅ |
| Full-screen hero section | ✅ |
| Live working clock (real time) | ✅ |
| Featured collection (6 cards) | ✅ |
| Hover animations on cards | ✅ |
| Brand story + animated statistics | ✅ |
| Featured partners / ambassadors | ✅ |
| Product image slider with controls | ✅ |
| Latest news / blog cards | ✅ |
| Footer with newsletter | ✅ |
| Social media links | ✅ |
| Dark / Light theme toggle | ✅ (Bonus) |
| Scroll reveal animations | ✅ |
| Parallax effects | ✅ |
| Smooth scrolling | ✅ |
| Responsive (320px → 1440px+) | ✅ |
| SEO meta tags | ✅ |
| No external frameworks / templates | ✅ |
| Pure HTML5 / CSS3 / Vanilla JS | ✅ |

---

## Technology Stack

- **HTML5** — semantic structure, SEO-ready
- **CSS3** — custom properties, grid, flexbox, keyframe animations
- **Vanilla JavaScript** — zero dependencies
- **Google Fonts** — Cormorant Garamond + Barlow Condensed

---

## Browser Support

Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
