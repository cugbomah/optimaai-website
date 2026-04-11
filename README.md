# OptimaAI Website — v1.0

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
│   └── styles.css      Global stylesheet (CSS custom properties)
├── js/
│   └── main.js         Scroll animations, nav, FAQ, chat widget, cookie banner
├── images/
│   ├── Ana_Aviles.jpg
│   ├── Chris_Ugbomah.jpg
│   └── og-image.jpg    (TODO: add a branded social share image)
└── favicon.ico         (TODO: add a favicon)
```

---

## Deploying to Hostinger

### Option A: File Manager (easiest)

1. Log in to your Hostinger control panel
2. Go to **Files → File Manager**
3. Open the `public_html` folder (this is your website root)
4. Upload all files from this folder, preserving the directory structure:
   - Upload `css/`, `js/`, `images/` folders
   - Upload all `.html` files
5. Visit your domain — the site should load immediately

### Option B: FTP

1. Use an FTP client (e.g. FileZilla)
2. Connect using your Hostinger FTP credentials (found in Hosting → FTP Accounts)
3. Navigate to `/public_html/`
4. Upload all files, preserving folder structure

---

## TODO — Required Before Going Live

Replace all placeholder values in the HTML files before launch. Search for `TODO` across all files.

### 1. WhatsApp Number
Search for `YOURNUMBER` in all HTML files and replace with your WhatsApp number in international format (no `+`, no spaces):

```
https://wa.me/13061234567
```

Files to update: `index.html`, `about.html`, `services.html`, `process.html`, `contact.html`

### 2. Calendly Link
In `contact.html`, find the Calendly widget and replace `YOUR_CALENDLY_LINK` with your Calendly username:

```html
data-url="https://calendly.com/optimaai"
```

If you don't have Calendly yet, sign up free at https://calendly.com

### 3. Contact Form Email
In `contact.html`, replace `YOUR_EMAIL` in the form action with your email address:

```html
action="https://formsubmit.co/info@optimaai.ca"
```

FormSubmit will send you a verification email the first time a form is submitted. No backend or account required.

### 4. Tidio Live Chat (optional)
To activate the live chat widget:
1. Sign up at https://www.tidio.com
2. Create a project and get your embed key
3. In each HTML file, uncomment and update the Tidio script tag in the `<head>`:

```html
<script src="//code.tidio.co/YOUR_TIDIO_KEY.js" async></script>
```

### 5. LinkedIn URLs
Search for `TODO: Add your LinkedIn` in the HTML files and replace the `href="#"` on LinkedIn links with your actual LinkedIn profile URLs.

### 6. Phone Number
Search for `306) XXX-XXXX` and replace with your actual phone number in all HTML files.

### 7. Email Address
The placeholder email is `info@optimaai.ca`. If your actual email differs, update it in all footer and contact sections.

### 8. Favicon
Add a `favicon.ico` file to the root folder. You can generate one at https://favicon.io

### 9. Social Share Image
Add a branded `og-image.jpg` to the `images/` folder. Recommended size: 1200×630px. This appears when links are shared on social media.

---

## Features

- Sticky nav with frosted glass scroll effect
- Animated hero SVG illustration (no external images)
- Scroll-triggered fade-in animations (`IntersectionObserver`)
- FAQ accordion with CSS `max-height` transitions
- Animated process timeline (3 steps)
- Floating chat widget with popup options
- WhatsApp floating button with tooltip
- Cookie consent banner with `localStorage` persistence
- Responsive at 375px, 768px, 1024px, 1280px, 1440px
- Semantic HTML with ARIA labels
- SEO meta tags and Open Graph tags on all pages
- No build tools, no npm, no frameworks — pure HTML/CSS/JS

---

## Third-Party Services Used

| Service | Purpose | Cost |
|---------|---------|------|
| FormSubmit.co | Contact form email delivery | Free |
| Calendly | Meeting scheduling embed | Free tier available |
| Tidio | Live chat widget | Free tier available |
| Google Fonts | Syne + DM Sans typography | Free |

---

## Browser Support

Tested and compatible with:
- Chrome / Edge (latest)
- Firefox (latest)
- Safari (latest, macOS & iOS)
- Mobile Chrome & Safari

`IntersectionObserver` has a fallback for older browsers (elements shown immediately).

---

*OptimaAI — Smart Solutions for Growing Businesses. Saskatchewan, Canada.*
