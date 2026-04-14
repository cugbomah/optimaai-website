# OptimaAI Website — v4.0

Static HTML/CSS/JS website for OptimaAI, built for Hostinger shared hosting.

---

## File Structure

```
/
├── index.html          Home page
├── about.html          About Us / Team
├── services.html       Our Services
├── process.html        How We Work (3-step timeline)
├── contact.html        Contact & Book a Meeting
├── privacy.html        Privacy Policy
├── terms.html          Terms of Service
├── css/
│   └── styles.css      Global stylesheet (CSS custom properties + dark/light theme)
├── js/
│   └── main.js         Scroll animations, nav, FAQ, chat widget, cookie banner, theme toggle
└── images/
    ├── Ana_Aviles.jpg
    ├── Chris_Ugbomah.jpg
    └── og-image.jpg    (TODO: add a branded social share image)
```

---

## Deploying to Hostinger

### Option A: File Manager (easiest)

1. Log in to your Hostinger control panel
2. Go to **Files → File Manager**
3. Open the `public_html` folder (this is your website root)
4. Upload all files, preserving folder structure:
   - `css/`, `js/`, `images/` folders
   - All `.html` files
5. Visit your domain — the site loads immediately

### Option B: FTP

1. Use an FTP client (e.g. FileZilla)
2. Connect with your Hostinger FTP credentials (found in Hosting → FTP Accounts)
3. Navigate to `/public_html/`
4. Upload all files, preserving folder structure

---

## Local Development

No build tools required. Serve the site with:

```bash
npx serve . --listen 3000
```

Then open http://localhost:3000. Edits to HTML/CSS/JS are reflected on page refresh.

---

## TODO — Required Before Going Live

Replace all placeholder values in the HTML files before launch. Search for `TODO` across all files.

### 1. WhatsApp Number
Search for `YOURNUMBER` in all HTML files and replace with your WhatsApp number in international format (no `+`, no spaces):

```
https://wa.me/13061234567
```

### 2. Calendly Link
In `contact.html`, replace `YOUR_CALENDLY_LINK` with your Calendly username:

```html
data-url="https://calendly.com/optimaai"
```

Sign up free at https://calendly.com

### 3. Contact Form Email
In `contact.html`, replace `YOUR_EMAIL` in the form action:

```html
action="https://formsubmit.co/info@optimaai.ca"
```

FormSubmit sends a verification email on first submission — no backend or account required.

### 4. Tidio Live Chat (optional)
1. Sign up at https://www.tidio.com and get your embed key
2. In each HTML file, uncomment and update the Tidio script in `<head>`:

```html
<script src="//code.tidio.co/YOUR_TIDIO_KEY.js" async></script>
```

### 5. LinkedIn URLs
Search for `TODO: Add your LinkedIn` and replace `href="#"` with your actual profile URLs.

### 6. Phone Number
Search for `306) XXX-XXXX` and replace with your actual number in all HTML files.

### 7. Favicon
Add `favicon.ico` to the root folder. Generate one at https://favicon.io

### 8. Social Share Image
Add `images/og-image.jpg` (1200×630px) for social media link previews.

---

## Features

- Dark / light theme toggle with `localStorage` persistence (dark default)
- Sticky nav with frosted glass scroll effect
- Animated hero SVG illustration
- Scroll-triggered fade-in animations (`IntersectionObserver`)
- FAQ accordion
- Animated process timeline
- Floating chat widget with popup options
- WhatsApp floating button
- Cookie consent banner
- Responsive at 375px, 768px, 1024px, 1280px, 1440px
- Semantic HTML with ARIA labels
- SEO meta tags and Open Graph tags on all pages
- No build tools, no npm, no frameworks

---

## Third-Party Services

| Service | Purpose | Cost |
|---------|---------|------|
| FormSubmit.co | Contact form delivery | Free |
| Calendly | Meeting scheduling embed | Free tier available |
| Tidio | Live chat widget | Free tier available |
| Google Fonts | Syne + DM Sans typography | Free |

---

*OptimaAI — Smart Solutions for Growing Businesses. Saskatchewan, Canada.*
