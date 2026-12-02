# SachinBio

**🌐 Live Website:** [https://sachinbioo.netlify.app](https://sachinbioo.netlify.app)

A minimal, atmospheric dark glassmorphism **Personal Bio-Link Website** built for **Sachin Kumar**. Designed as a single, fast-loading landing page to connect visitors to profiles, resume, certificates, projects, and contact options.

---

## Technology Used

- **HTML5** — Semantic, accessible markup
- **CSS3** — Mobile-first responsive layout, frosted glassmorphism (`backdrop-filter`), custom properties, and `prefers-reduced-motion` support
- **Vanilla JavaScript** — Central configuration (`SACHIN_BIO_CONFIG`), dynamic rendering, graceful placeholder handling, and interactive contact modal
- **Zero frameworks or backend dependencies** — 100% static and ready for GitHub Pages

---

## Project Structure

```text
SachinBio/
├── index.html                  # Main bio-link landing page
├── style.css                   # Dark rainy-night glassmorphism stylesheet
├── script.js                   # Central configuration + UI rendering logic
├── README.md                   # Project & deployment documentation
├── assets/
│   ├── images/
│   │   ├── rainy-night-bg.webp # Optimized atmospheric background (WebP)
│   │   └── rainy-night-bg.jpg  # Optimized atmospheric background (JPEG fallback)
│   ├── documents/              # Place Resume PDF and optional certificate PDFs here
│   └── icons/
│       └── favicon.svg         # Minimal monogram favicon
└── certificates/
    └── index.html              # Dedicated Certificates & Achievements page
```

---

## How to Configure Personal Links

All personal details, social links, main bio buttons, and certificates live in **`SACHIN_BIO_CONFIG`** at the top of [`script.js`](script.js).

1. Open `script.js`.
2. Update `profile` (`name`, `tagline`, `location`, `photo`).
3. Replace empty strings `""` in `socials` with your real URLs:
   - `github`: e.g. `"https://github.com/your-username"`
   - `linkedin`: e.g. `"https://www.linkedin.com/in/your-username"`
   - `instagram`: e.g. `"https://www.instagram.com/your-username"`
   - `email`: e.g. `"yourname@example.com"`
4. Update `links` for **My GitHub**, **My LinkedIn**, and **My Projects** with your real URLs.

Any link left empty (`""`) stays clearly marked as **Pending** and shows a polite notification instead of navigating to a broken or fake destination.

---

## How to Replace the Profile Image

Until a photo is configured, SachinBio displays a clean **SK** initials avatar.

1. Save your photo (square aspect ratio recommended, e.g., `400x400` or `600x600`, `.jpg` or `.webp`) inside `assets/images/`, for example:
   ```text
   assets/images/profile.jpg
   ```
2. Open `script.js` and update `SACHIN_BIO_CONFIG.profile.photo`:
   ```js
   photo: "assets/images/profile.jpg",
   ```
3. Refresh the page. If the image path is ever missing or fails to load, the page automatically falls back to the **SK** initials avatar.

---

## How to Add Your Resume

1. Export your resume as a PDF and save it inside `assets/documents/`:
   ```text
   assets/documents/Sachin_Kumar_Resume.pdf
   ```
2. In `script.js`, locate the `resume` item inside `SACHIN_BIO_CONFIG.links` and set `available` to `true`:
   ```js
   {
     id: "resume",
     title: "My Resume",
     subtitle: "Download PDF resume",
     icon: "file-text",
     type: "download",
     url: "assets/documents/Sachin_Kumar_Resume.pdf",
     available: true,
     downloadName: "Sachin_Kumar_Resume.pdf",
   },
   ```

---

## How to Add Certificates

Certificates and achievements are configured in `SACHIN_BIO_CONFIG.certificates` inside `script.js` and rendered automatically on `certificates/index.html`.

For each verified certificate:
1. Set `verified: true`.
2. Add your real `issueDate`, `credentialId` (if applicable), `verifyUrl`, and/or `documentPath` (for PDFs placed in `assets/documents/`).
3. Update `note` with a short factual description.

Example:

```js
{
  title: "CompTIA Network+",
  issuer: "CompTIA",
  category: "Networking",
  verified: true,
  issueDate: "Month YYYY",
  credentialId: "YOUR-REAL-ID",
  verifyUrl: "https://www.certmetrics.com/...",
  documentPath: "",
  note: "Validated core networking, routing, and security fundamentals.",
}
```

---

## Running Locally

Because SachinBio is purely static, you can preview it either by opening `index.html` directly in a browser or by running a quick local static server:

```bash
# Using Python 3
python -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

---

## Deploying to GitHub Pages

1. Create a public GitHub repository named **`SachinBio`**.
2. Push this project folder to the `main` branch of your repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: SachinBio personal bio-link site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/SachinBio.git
   git push -u origin main
   ```
3. On GitHub, open your repository **Settings → Pages**.
4. Under **Build and deployment**:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main` and folder `/ (root)`
5. Click **Save**. Within 1–2 minutes, your site will be live at:
   `https://<your-username>.github.io/SachinBio/`
