# Quick Plumber Services Dubai

24/7 emergency plumbing, water tank cleaning, drain cleaning, leak repair, and electrical maintenance website for **Dubai, UAE** (also serving Sharjah and Ajman).

## Developer / Credit

Is website ko **MCAURA** ke Developer **Chand Ali** ne banaya hai.

- **Developer:** Chand Ali
- **Organization:** MCAURA
- **Project:** Quick Plumber Services Dubai

## Website Details

- **Business:** Quick Plumber Services Dubai
- **Location:** Dubai, United Arab Emirates
- **Service Areas:** Dubai, Sharjah, Ajman
- **Availability:** 24/7 Emergency Service
- **Phone / WhatsApp:** +971 56 875 7902
- **WhatsApp Link:** `https://wa.me/971568757902`

### Services

| Category | Services |
| --- | --- |
| Plumbing Services | Pipe Installation & Repair, Bathroom Plumbing, Kitchen Plumbing, Water Heater Service, Fixture Installation, Emergency Plumbing |
| Water Tank Cleaning | Underground Tank Cleaning, Overhead Tank Cleaning, Disinfection & Sanitization, Tank Inspection & Maintenance |
| Drain Cleaning | Kitchen Drain Unclogging, Bathroom Drain Cleaning, Floor Drain Cleaning, Sewer Line Cleaning |
| Water Leakage Repair | Leak Detection, Pipe Leak Repair, Ceiling & Wall Leak Fix, Faucet & Valve Leak Repair |
| Electrical Services | Wiring & Rewiring, Switch & Socket Repair, Light Installation, Emergency Electrical Repair |

### Features

- Responsive, mobile-friendly layout with slide-out mobile navigation drawer
- Auto-playing hero slider with 5 service banners
- 22 individual service detail pages inside `Pages/`
- Home page sections: Services, Why Us (redesigned), and Customer Reviews
- Dedicated Blog page (`Pages/blog.html`) with 3 individual article pages under `Pages/`
- Direct Call and WhatsApp buttons on every service card and CTA
- Animated preloader (faucet, falling water drop, basin, percentage counter) matching `loading.html`, applied to all 23 pages via `css/loader.css` and `js/loader.js`
- Accessibility attributes (ARIA labels, live status, keyboard Escape to close menu)

## Project Structure

```text
.
├── index.html                 # Home / main services page
├── loading.html               # Original preloader reference
├── Pages/                     # 22 service detail pages
├── assets/images/             # Logo and hero images
├── css/
│   ├── tailwind.css           # Tailwind v4 source + custom site styles
│   ├── style.css              # Compiled stylesheet
│   └── loader.css             # Preloader styles
├── js/
│   ├── main.js                # Mobile menu and hero slider
│   └── loader.js              # Preloader markup and progress animation
├── package.json               # Tailwind CSS build scripts
└── README.md
```

## Tech Stack

- HTML5, CSS3, JavaScript (vanilla)
- Tailwind CSS v4 via `@tailwindcss/cli`
- Google Fonts (Manrope)
- Static site — no backend or build step required to view

## How to Run

Open `index.html` directly in a browser, or serve the folder locally:

```powershell
npx serve .
```

To rebuild `css/style.css` after editing `css/tailwind.css`:

```powershell
npm install
npm run build
```

Use `npm run watch` for automatic rebuilding while editing.
