/**
 * ============================================================================
 * SACHINBIO — CENTRAL CONFIGURATION
 * ============================================================================
 * Edit all personal details, social links, resume path, and certificates here.
 * Leave any unavailable URL as an empty string ("") — SachinBio will never
 * invent fake destinations and will handle unconfigured items gracefully.
 * ============================================================================
 */

const SACHIN_BIO_CONFIG = {
  profile: {
    name: "Sachin Kumar",
    initials: "SK",
    tagline: "BCA Student | Aspiring SOC Analyst | Cybersecurity Enthusiast",
    location: "Patna, Bihar, India",
    contactEmail: "sachinkumar47552@gmail.com",
    /**
     * Profile Photo:
     * 1. Place your real photo inside: assets/images/ (e.g., profile.jpg)
     * 2. Set photo to "assets/images/profile.jpg"
     * Leave empty ("") to show the temporary initials avatar ("SK").
     */
    photo: "assets/images/profile.jpg",
    photoAlt: "Sachin Kumar profile photo",
  },

  /**
   * EmailJS Direct Contact Form Configuration:
   * 1. Create a free account at https://www.emailjs.com/
   * 2. Connect your Gmail (sachinkumar47552@gmail.com) under Email Services -> copy Service ID
   * 3. Create an Email Template -> copy Template ID
   * 4. Go to Account -> General -> copy Public Key
   * NEVER paste a Private Key here. Replace the 3 placeholder strings below:
   */
  emailjs: {
    toEmail: "sachinkumar47552@gmail.com",
    serviceId: "service_hom1c3d",
    templateId: "template_l24eicb",
    publicKey: "VDy1j_jSNSqaTvxX0",
  },

  /**
   * Social Media Icons Row:
   * Replace empty strings ("") with your real profile URLs when ready.
   * For email, enter either "yourname@example.com" or "mailto:yourname@example.com".
   */
  socials: [
    {
      id: "github",
      label: "GitHub",
      url: "https://github.com/sachin-kumar-labs",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/sachin-kumarlinked/",
    },
    {
      id: "instagram",
      label: "Instagram",
      url: "https://www.instagram.com/sachinn.official45?avpt=MTlxb3VwZjNuMmVsbg==",
    },
    {
      id: "email",
      label: "Email",
      url: "sachinkumar47552@gmail.com",
    },
  ],

  /**
   * Main Bio Link Buttons:
   * - type: "external" | "internal" | "contact-modal" | "download"
   */
  links: [
    {
      id: "resume",
      title: "Resume",
      icon: "file-text",
      type: "external",
      url: "https://drive.google.com/file/d/1K_W3jkf3fi1UerJ2iShH7x2NOGPU5EQ2/view?usp=sharing",
    },
    {
      id: "github",
      title: "My GitHub",
      subtitle: "Code & security repositories",
      icon: "github",
      type: "external",
      url: "https://github.com/sachin-kumar-labs",
    },
    {
      id: "linkedin",
      title: "My LinkedIn",
      subtitle: "Professional network & profile",
      icon: "linkedin",
      type: "external",
      url: "https://www.linkedin.com/in/sachin-kumarlinked/",
    },
    {
      id: "certificates",
      title: "My Certificates",
      subtitle: "Credentials & workshop records",
      icon: "award",
      type: "internal",
      url: "certificates/index.html",
    },
    {
      id: "projects",
      title: "My Projects",
      subtitle: "Cybersecurity & web builds",
      icon: "folder-git",
      type: "internal",
      url: "projects/index.html",
    },
    {
      id: "contact",
      title: "Contact Me",
      subtitle: "Direct email & quick reach",
      icon: "mail",
      type: "contact-modal",
      url: "",
    },
  ],

  /**
   * Certificates & Workshops (displayed on certificates/index.html):
   */
  certificates: [
    {
      title: "Advanced Excel",
      description: "Training in Microsoft Excel and spreadsheet skills.",
      url: "https://drive.google.com/file/d/1Z8Tv3v8cfmtwyaEJV5ASGPfXyLrpIJ6A/view?usp=sharing",
    },
    {
      title: "AI Drone Workshop",
      description: "Workshop related to Artificial Intelligence and drone technology.",
      url: "https://drive.google.com/file/d/1T_gM_uzA14C1jnHMIOQ1Q0-6IIfWkc48/view?usp=sharing",
    },
    {
      title: "CompTIA Network+ Workshop",
      description: "Networking fundamentals and related technical concepts.",
      url: "https://drive.google.com/file/d/1t2uv9XPYmT6Kf7qolNQXbswrmm4tdUxH/view?usp=sharing",
    },
    {
      title: "CompTIA A+ Workshop",
      description: "Computer hardware, troubleshooting and IT support fundamentals.",
      url: "https://drive.google.com/file/d/14_lreloxgmaHjqKJ5ggBb-ALFbBqYqsI/view?usp=sharing",
    },
    {
      title: "Digital Detective Workshop",
      description: "Three-day workshop focused on cybersecurity and digital investigation.",
      url: "https://drive.google.com/file/d/1GO1Z_0eLEBjwLCdJTlE3mK8tToq8aQQ_/view?usp=sharing",
    },
    {
      title: "Google AI Essentials",
      description: "Foundational knowledge of generative AI and practical AI applications.",
      url: "https://drive.google.com/file/d/1CeZLCmJlZRchqGq-4dPp1Im1axUhYOJ3/view?usp=sharing",
    },
    {
      title: "Google Prompting Essentials",
      description: "Learning effective prompting techniques for working with generative AI.",
      url: "https://drive.google.com/file/d/1m0hfkItYpMMu3B_y0Jz7Tvw16e49bltE/view?usp=sharing",
    },
    {
      title: "Web Development Workshop",
      description: "Workshop covering web development concepts and fundamentals.",
      url: "https://drive.google.com/file/d/1UTjbNSeKya9com2CbGgvSF339Y9HeJRl/view?usp=sharing",
    },
  ],

  /**
   * Projects (displayed on projects/index.html):
   */
  projects: [
    {
      name: "LogsTracker",
      subtitle: "LogsTracker – Cybersecurity Log Analysis",
      description:
        "LogsTracker is a Python-based cybersecurity log analysis project designed to help users analyze log data through a web interface.",
      technologies: ["Python", "FastAPI", "Vite"],
      liveUrl: "https://logs-tracker1.vercel.app/",
    },
  ],
};

/* ============================================================================
   SVG Icon Registry (Official Full-Colour Brand Logos & Crisp UI Icons)
   ============================================================================ */

const ICONS = {
  github: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#181717" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="4.5" fill="#0A66C2"/><path fill="#ffffff" d="M18.5 18.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75ZM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68Zm1.39 9.94v-8.37H5.5v8.37h2.77Z"/></svg>`,
  instagram: `<svg viewBox="0 0 24 24" aria-hidden="true"><defs><radialGradient id="sb-ig-grad" cx="0.28" cy="1.05" r="1.35"><stop offset="0%" stop-color="#fdf497"/><stop offset="8%" stop-color="#fdf497"/><stop offset="40%" stop-color="#fd5949"/><stop offset="68%" stop-color="#d6249f"/><stop offset="100%" stop-color="#285aeb"/></radialGradient></defs><rect x="2" y="2" width="20" height="20" rx="5.2" fill="url(#sb-ig-grad)"/><rect x="5.4" y="5.4" width="13.2" height="13.2" rx="3.7" fill="none" stroke="#ffffff" stroke-width="1.6"/><circle cx="12" cy="12" r="3.2" fill="none" stroke="#ffffff" stroke-width="1.6"/><circle cx="16.1" cy="7.9" r="1" fill="#ffffff"/></svg>`,
  email: `<svg viewBox="64 112 384 288" aria-hidden="true"><path fill="#4285F4" d="M158 391v-142l-82-63V361q0 30 30 30z"/><path fill="#34A853" d="M354 391v-142l82-63V361q0 30-30 30z"/><path fill="#FBBC04" d="M436 188l-82 63v-98l30-23c27-21 52 0 52 26z"/><path fill="#EA4335" d="M154 248l102 77l102-77v-98l-102 77l-102-77z"/><path fill="#C5221F" d="M76 188l82 63v-98l-30-23c-27-21-52 0-52 26z"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
  "file-text": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>`,
  award: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`,
  "folder-git": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><circle cx="12" cy="13" r="2"/><path d="M14 13h3"/><path d="M7 13h3"/></svg>`,
  "arrow-right": `<svg class="link-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
  "external-link": `<svg class="link-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>`,
  download: `<svg class="link-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>`,
  copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`,
};

const TECH_ICONS = {
  python: `<svg viewBox="16 16 32 32" aria-hidden="true"><defs><linearGradient id="sb-py-blue" x1="19.075" x2="34.898" y1="18.782" y2="34.658" gradientUnits="userSpaceOnUse"><stop stop-color="#387EB8"/><stop offset="1" stop-color="#366994"/></linearGradient><linearGradient id="sb-py-yellow" x1="28.809" x2="45.803" y1="28.882" y2="45.163" gradientUnits="userSpaceOnUse"><stop stop-color="#FFE052"/><stop offset="1" stop-color="#FFC331"/></linearGradient></defs><path fill="url(#sb-py-blue)" d="M31.885 16c-8.124 0-7.617 3.523-7.617 3.523l.01 3.65h7.752v1.095H21.197S16 23.678 16 31.876c0 8.196 4.537 7.906 4.537 7.906h2.708v-3.804s-.146-4.537 4.465-4.537h7.688s4.32.07 4.32-4.175v-7.019S40.374 16 31.885 16zm-4.275 2.454a1.394 1.394 0 1 1 0 2.79 1.393 1.393 0 0 1-1.395-1.395c0-.771.624-1.395 1.395-1.395z"/><path fill="url(#sb-py-yellow)" d="M32.115 47.833c8.124 0 7.617-3.523 7.617-3.523l-.01-3.65H31.97v-1.095h10.832S48 40.155 48 31.958c0-8.197-4.537-7.906-4.537-7.906h-2.708v3.803s.146 4.537-4.465 4.537h-7.688s-4.32-.07-4.32 4.175v7.019s-.656 4.247 7.833 4.247zm4.275-2.454a1.393 1.393 0 0 1-1.395-1.395 1.394 1.394 0 1 1 1.395 1.395z"/></svg>`,
  fastapi: `<svg viewBox="0 0 256 256" aria-hidden="true"><circle cx="128" cy="128" r="112" fill="#ffffff"/><path fill="#009688" d="M128 0C57.33 0 0 57.33 0 128s57.33 128 128 128 128-57.33 128-128S198.67 0 128 0Zm-6.67 230.605v-80.288H76.699l64.128-124.922v80.288h42.966L121.33 230.605Z"/></svg>`,
  vite: `<svg viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="sb-vite-bg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#41D1FF"/><stop offset="100%" stop-color="#BD34FE"/></linearGradient><linearGradient id="sb-vite-bolt" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#FFEE83"/><stop offset="25%" stop-color="#FFDD35"/><stop offset="100%" stop-color="#FFA800"/></linearGradient></defs><path fill="url(#sb-vite-bg)" d="M29.8836 6.146L16.7418 29.6457c-.2714.4851-.9684.488-1.2439.0052L2.0956 6.1482c-.3-.5262.1498-1.1635.746-1.057l13.156 2.3516a.7144.7144 0 00.2537-.0004l12.8808-2.3478c.5942-.1083 1.0463.5241.7515 1.0513z"/><path fill="url(#sb-vite-bolt)" d="M22.2644 2.0069l-9.7253 1.9056a.3571.3571 0 00-.2879.3294l-.5982 10.1038c-.014.238.2045.4227.4367.3691l2.7077-.6248c.2534-.0585.4823.1647.4302.4194l-.8044 3.9393c-.0542.265.1947.4918.4536.4132l1.6724-.5082c.2593-.0787.5084.1487.4536.414l-1.2784 6.1877c-.08.387.4348.598.6495.2662L16.5173 25 24.442 9.1848c.1327-.2648-.096-.5667-.387-.5106l-2.787.5379c-.262.0505-.4848-.1934-.4109-.4497l1.8191-6.306c.074-.2568-.1496-.5009-.4118-.4495z"/></svg>`,
};

/* ============================================================================
   Helpers
   ============================================================================ */

const BASE_PATH = document.documentElement.dataset.basePath || ".";

function resolveAssetPath(path) {
  if (!path) return "";
  if (/^(https?:|mailto:|tel:|data:|\/)/i.test(path)) {
    return path;
  }
  return BASE_PATH === "." ? path : `${BASE_PATH}/${path}`;
}

function normalizeEmailUrl(rawUrl) {
  const trimmed = (rawUrl || "").trim();
  if (!trimmed) return "";
  return trimmed.toLowerCase().startsWith("mailto:") ? trimmed : `mailto:${trimmed}`;
}

function extractEmailAddress(rawUrl) {
  const trimmed = (rawUrl || "").trim();
  if (!trimmed) return "";
  return trimmed.replace(/^mailto:/i, "");
}

let toastTimer = null;
function showToast(message) {
  const toastEl = document.getElementById("toast");
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("is-visible");
  }, 2800);
}

/* ============================================================================
   Landing Page Renderer
   ============================================================================ */

function renderProfile() {
  const { profile } = SACHIN_BIO_CONFIG;

  const nameEl = document.getElementById("profileName");
  const taglineEl = document.getElementById("profileTagline");
  const locationEl = document.getElementById("profileLocation");
  const photoEl = document.getElementById("profilePhoto");
  const fallbackEl = document.getElementById("avatarFallback");
  const footerNameEl = document.getElementById("footerName");

  if (nameEl) nameEl.textContent = profile.name;
  if (footerNameEl) footerNameEl.textContent = profile.name;
  if (taglineEl) taglineEl.textContent = profile.tagline;
  if (locationEl) locationEl.textContent = profile.location;
  if (fallbackEl) fallbackEl.textContent = profile.initials || "SK";

  if (photoEl && fallbackEl) {
    const photoSrc = resolveAssetPath((profile.photo || "").trim());
    if (photoSrc) {
      photoEl.alt = profile.photoAlt || `${profile.name} profile photo`;
      photoEl.addEventListener("load", () => {
        photoEl.classList.remove("hidden");
        fallbackEl.classList.add("hidden");
      });
      photoEl.addEventListener("error", () => {
        photoEl.classList.add("hidden");
        fallbackEl.classList.remove("hidden");
      });
      photoEl.src = photoSrc;
      if (photoEl.complete && photoEl.naturalWidth > 0) {
        photoEl.classList.remove("hidden");
        fallbackEl.classList.add("hidden");
      }
    } else {
      photoEl.classList.add("hidden");
      fallbackEl.classList.remove("hidden");
    }
  }
}

function renderSocials() {
  const container = document.getElementById("socialRow");
  if (!container) return;
  container.innerHTML = "";

  SACHIN_BIO_CONFIG.socials.forEach((social) => {
    const rawUrl = (social.url || "").trim();
    const isEmail = social.id === "email";
    const resolvedUrl = isEmail ? normalizeEmailUrl(rawUrl) : rawUrl;
    const isConfigured = Boolean(resolvedUrl);

    const anchor = document.createElement("a");
    anchor.className = `social-btn social-btn--${social.id}`;
    anchor.setAttribute("aria-label", isConfigured ? social.label : `${social.label} (Not configured yet)`);
    anchor.title = isConfigured ? social.label : `${social.label} — link not configured yet`;
    anchor.dataset.configured = String(isConfigured);
    anchor.innerHTML = ICONS[social.id] || ICONS["external-link"];

    if (isConfigured) {
      anchor.href = resolvedUrl;
      if (!isEmail) {
        anchor.target = "_blank";
        anchor.rel = "noopener noreferrer";
      }
    } else {
      anchor.href = "#";
      anchor.setAttribute("aria-disabled", "true");
      anchor.addEventListener("click", (event) => {
        event.preventDefault();
        showToast(`${social.label} URL is not configured yet (edit script.js).`);
      });
    }

    container.appendChild(anchor);
  });
}

function getLinkStatus(link) {
  if (link.type === "internal") {
    return { configured: Boolean((link.url || "").trim()), href: resolveAssetPath(link.url) };
  }
  if (link.type === "download") {
    const ready = Boolean(link.available && (link.url || "").trim());
    return { configured: ready, href: ready ? resolveAssetPath(link.url) : "" };
  }
  if (link.type === "contact-modal") {
    return { configured: true, href: "" };
  }
  const url = (link.url || "").trim();
  return { configured: Boolean(url), href: url };
}

function renderMainLinks() {
  const stack = document.getElementById("linksStack");
  if (!stack) return;
  stack.innerHTML = "";

  SACHIN_BIO_CONFIG.links.forEach((link) => {
    const { configured, href } = getLinkStatus(link);
    const isModalTrigger = link.type === "contact-modal";

    const el = document.createElement(isModalTrigger ? "button" : "a");
    if (isModalTrigger) {
      el.type = "button";
    }
    el.className = "link-btn glass-surface";
    el.dataset.id = link.id;
    el.dataset.type = link.type;
    el.dataset.configured = String(configured);
    if (link.subtitle) {
      el.title = `${link.title} — ${link.subtitle}`;
    }

    // Left circular icon badge
    const iconWrap = document.createElement("span");
    iconWrap.className = `link-icon-wrap link-icon-wrap--${link.id}`;
    iconWrap.innerHTML = ICONS[link.icon] || ICONS["external-link"];

    // Centered label (with optional description when actionText is provided)
    const textWrap = document.createElement("span");
    textWrap.className = "link-text";

    const titleEl = document.createElement("span");
    titleEl.className = "link-title";
    titleEl.textContent = link.title;
    textWrap.appendChild(titleEl);

    if (link.actionText && link.subtitle) {
      el.classList.add("link-btn--featured");
      const descEl = document.createElement("span");
      descEl.className = "link-desc";
      descEl.textContent = link.subtitle;
      textWrap.appendChild(descEl);
    }

    el.appendChild(iconWrap);
    el.appendChild(textWrap);

    if (link.actionText) {
      const trailing = document.createElement("span");
      trailing.className = "link-trailing";
      const actionPill = document.createElement("span");
      actionPill.className = "action-pill";
      actionPill.textContent = link.actionText;
      trailing.appendChild(actionPill);
      el.appendChild(trailing);
    } else if (!configured) {
      const trailing = document.createElement("span");
      trailing.className = "link-trailing";
      const pill = document.createElement("span");
      pill.className = "status-pill";
      pill.textContent = "Pending";
      trailing.appendChild(pill);
      el.appendChild(trailing);
    }

    if (isModalTrigger) {
      el.addEventListener("click", openContactModal);
    } else if (configured) {
      el.href = href;
      if (link.type === "external") {
        el.target = "_blank";
        el.rel = "noopener noreferrer";
      } else if (link.type === "download") {
        el.setAttribute("download", link.downloadName || "");
      }
    } else {
      el.href = "#";
      el.setAttribute("aria-disabled", "true");
      el.addEventListener("click", (event) => {
        event.preventDefault();
        if (link.type === "download") {
          showToast("Resume PDF not uploaded yet — place it in assets/documents/ and enable it in script.js.");
        } else {
          showToast(`${link.title} link is not configured yet (edit script.js).`);
        }
      });
    }

    stack.appendChild(el);
  });
}

/* ============================================================================
   Contact Modal & EmailJS Enquiry Form
   ============================================================================ */

const COUNTRY_CALLING_CODES = [
  { flag: "🇮🇳", name: "India", code: "+91", minDigits: 10, maxDigits: 10, pattern: /^[6-9]\d{9}$/ },
  { flag: "🇺🇸", name: "United States", code: "+1", minDigits: 10, maxDigits: 10 },
  { flag: "🇬🇧", name: "United Kingdom", code: "+44", minDigits: 10, maxDigits: 11 },
  { flag: "🇦🇪", name: "United Arab Emirates", code: "+971", minDigits: 9, maxDigits: 9 },
  { flag: "🇸🇬", name: "Singapore", code: "+65", minDigits: 8, maxDigits: 8 },
  { flag: "🇦🇺", name: "Australia", code: "+61", minDigits: 9, maxDigits: 9 },
  { flag: "🇨🇦", name: "Canada", code: "+1", minDigits: 10, maxDigits: 10 },
  { flag: "🇩🇪", name: "Germany", code: "+49", minDigits: 10, maxDigits: 11 },
  { flag: "🇫🇷", name: "France", code: "+33", minDigits: 9, maxDigits: 9 },
  { flag: "🇯🇵", name: "Japan", code: "+81", minDigits: 10, maxDigits: 10 },
  { flag: "🇸🇦", name: "Saudi Arabia", code: "+966", minDigits: 9, maxDigits: 9 },
  { flag: "🇶🇦", name: "Qatar", code: "+974", minDigits: 8, maxDigits: 8 },
  { flag: "🇳🇵", name: "Nepal", code: "+977", minDigits: 10, maxDigits: 10 },
  { flag: "🇧🇩", name: "Bangladesh", code: "+880", minDigits: 10, maxDigits: 10 },
  { flag: "🇱🇰", name: "Sri Lanka", code: "+94", minDigits: 9, maxDigits: 9 },
  { flag: "🇲🇾", name: "Malaysia", code: "+60", minDigits: 9, maxDigits: 10 },
  { flag: "🇳🇱", name: "Netherlands", code: "+31", minDigits: 9, maxDigits: 9 },
  { flag: "🇨🇭", name: "Switzerland", code: "+41", minDigits: 9, maxDigits: 9 },
  { flag: "🇮🇪", name: "Ireland", code: "+353", minDigits: 9, maxDigits: 9 },
  { flag: "🇳🇿", name: "New Zealand", code: "+64", minDigits: 8, maxDigits: 10 },
  { flag: "🇿🇦", name: "South Africa", code: "+27", minDigits: 9, maxDigits: 9 },
  { flag: "🇮🇹", name: "Italy", code: "+39", minDigits: 9, maxDigits: 10 },
  { flag: "🇪🇸", name: "Spain", code: "+34", minDigits: 9, maxDigits: 9 },
  { flag: "🇰🇷", name: "South Korea", code: "+82", minDigits: 9, maxDigits: 11 },
  { flag: "🇧🇷", name: "Brazil", code: "+55", minDigits: 10, maxDigits: 11 },
  { flag: "🇮🇩", name: "Indonesia", code: "+62", minDigits: 9, maxDigits: 12 },
];

const CONTACT_SUBJECT_OPTIONS = [
  "General Enquiry",
  "Job Opportunity",
  "Collaboration",
  "Project Discussion",
  "Cybersecurity",
  "Technical Support",
  "Website Development",
  "Business Enquiry",
  "Feedback",
  "Other",
];

let lastFocusedElement = null;
let isSubmittingContact = false;
let emailjsInitialized = false;

function isEmailJsConfigured() {
  const cfg = SACHIN_BIO_CONFIG.emailjs || {};
  const values = [cfg.serviceId, cfg.templateId, cfg.publicKey];
  return values.every(
    (v) =>
      typeof v === "string" &&
      v.trim().length > 0 &&
      !v.trim().startsWith("YOUR_")
  );
}

function buildEmailJsTemplateParams(data) {
  return {
    to_email: (SACHIN_BIO_CONFIG.emailjs && SACHIN_BIO_CONFIG.emailjs.toEmail) || "sachinkumar47552@gmail.com",
    from_name: data.fullName,
    reply_to: data.email,
    visitor_email: data.email,
    country_code: data.countryCode,
    country_name: data.countryName,
    phone_number: data.phoneDigits,
    mobile_number: `${data.countryCode} ${data.phoneDigits}`,
    subject: data.subject,
    email_subject: `New Website Enquiry – ${data.subject}`,
    message: data.message,
  };
}

function filterCountryCallingCodes(query) {
  const q = (query || "").trim().toLowerCase();
  if (!q) return COUNTRY_CALLING_CODES;
  const normalizedCodeQuery = q.replace(/^\+/, "");
  return COUNTRY_CALLING_CODES.filter(
    (c) =>
      c.name.toLowerCase().includes(q) ||
      c.code.toLowerCase().includes(q) ||
      c.code.replace(/^\+/, "").includes(normalizedCodeQuery)
  );
}

function validateContactFormValues(values) {
  const errors = {};
  const fullName = (values.fullName || "").trim();
  const email = (values.email || "").trim();
  const selectedCountry =
    COUNTRY_CALLING_CODES.find(
      (c) => c.code === values.countryCode && (!values.countryName || c.name === values.countryName)
    ) ||
    COUNTRY_CALLING_CODES.find((c) => c.code === values.countryCode) ||
    COUNTRY_CALLING_CODES[0];
  const rawPhone = (values.phone || "").trim();
  const phoneDigits = rawPhone.replace(/[\s\-().]/g, "");
  const subjectChoice = (values.subjectChoice || "").trim();
  const customSubject = (values.customSubject || "").trim();
  const resolvedSubject =
    subjectChoice === "Other" ? customSubject : subjectChoice;
  const message = (values.message || "").trim();

  if (fullName.length < 2) {
    errors.fullName = "Please enter your full name (at least 2 characters).";
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!rawPhone) {
    errors.phone = "Please enter your mobile number.";
  } else if (!/^\d+$/.test(phoneDigits)) {
    errors.phone = "Mobile number should contain digits only.";
  } else if (selectedCountry.pattern && !selectedCountry.pattern.test(phoneDigits)) {
    errors.phone = `Please enter a valid ${selectedCountry.minDigits}-digit ${selectedCountry.name} mobile number.`;
  } else if (
    phoneDigits.length < (selectedCountry.minDigits || 7) ||
    phoneDigits.length > (selectedCountry.maxDigits || 15)
  ) {
    const rangeText =
      selectedCountry.minDigits === selectedCountry.maxDigits
        ? `${selectedCountry.minDigits} digits`
        : `${selectedCountry.minDigits}–${selectedCountry.maxDigits} digits`;
    errors.phone = `Please enter a valid ${selectedCountry.name} number (${rangeText}).`;
  }

  if (!subjectChoice) {
    errors.subjectChoice = "Please choose a subject for your enquiry.";
  } else if (subjectChoice === "Other" && customSubject.length < 2) {
    errors.customSubject = "Please type your custom subject (at least 2 characters).";
  }

  if (message.length < 5) {
    errors.message = "Please enter your message (at least 5 characters).";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    cleaned: {
      fullName,
      email,
      countryCode: selectedCountry.code,
      countryName: selectedCountry.name,
      phoneDigits,
      subject: resolvedSubject,
      message,
    },
  };
}

function setFieldError(form, fieldName, errorMsg) {
  const errEl = form.querySelector(`[data-error-for="${fieldName}"]`);
  const inputEl = form.querySelector(`[data-field="${fieldName}"]`);
  if (errEl) {
    errEl.textContent = errorMsg || "";
    errEl.classList.toggle("hidden", !errorMsg);
  }
  if (inputEl) {
    inputEl.classList.toggle("is-invalid", Boolean(errorMsg));
    inputEl.setAttribute("aria-invalid", errorMsg ? "true" : "false");
  }
}

function buildContactFormDOM() {
  const form = document.createElement("form");
  form.id = "contactForm";
  form.className = "contact-form";
  form.noValidate = true;

  let selectedCountry = COUNTRY_CALLING_CODES[0]; // Default: India (+91)

  const subjectOptionsHtml = CONTACT_SUBJECT_OPTIONS.map(
    (opt) => `<option value="${opt}">${opt}</option>`
  ).join("");

  form.innerHTML = `
    <div class="form-field">
      <label class="form-label" for="contactName">Full Name <span class="req-star" aria-hidden="true">*</span></label>
      <input
        type="text"
        id="contactName"
        name="fullName"
        data-field="fullName"
        class="form-control"
        placeholder="Enter your full name"
        autocomplete="name"
        required
      />
      <p class="field-error hidden" data-error-for="fullName" role="alert"></p>
    </div>

    <div class="form-field">
      <label class="form-label" for="contactEmail">Email Address <span class="req-star" aria-hidden="true">*</span></label>
      <input
        type="email"
        id="contactEmail"
        name="email"
        data-field="email"
        class="form-control"
        placeholder="you@example.com"
        autocomplete="email"
        required
      />
      <p class="field-error hidden" data-error-for="email" role="alert"></p>
    </div>

    <div class="form-field phone-field-wrap">
      <label class="form-label" for="contactPhone">Mobile Number <span class="req-star" aria-hidden="true">*</span></label>
      <div class="phone-group">
        <div class="country-picker" id="countryPicker">
          <button
            type="button"
            id="countryPickerBtn"
            class="form-control country-trigger"
            aria-haspopup="listbox"
            aria-expanded="false"
            aria-label="Select country calling code"
          >
            <span class="country-trigger-flag" id="selectedCountryFlag">${selectedCountry.flag}</span>
            <span class="country-trigger-code" id="selectedCountryCode">${selectedCountry.code}</span>
            <span class="country-trigger-caret" aria-hidden="true">&#9662;</span>
          </button>

          <div class="country-dropdown hidden" id="countryDropdown" role="region" aria-label="Country calling code selector">
            <div class="country-search-wrap">
              <input
                type="search"
                id="countrySearchInput"
                class="form-control country-search-input"
                placeholder="Search country or +code..."
                aria-label="Search country or calling code"
                autocomplete="off"
              />
            </div>
            <ul class="country-list" id="countryList" role="listbox" aria-label="Countries"></ul>
          </div>
        </div>

        <input
          type="tel"
          id="contactPhone"
          name="phone"
          data-field="phone"
          class="form-control phone-input"
          inputmode="tel"
          placeholder="98765 43210"
          autocomplete="tel-national"
          required
        />
      </div>
      <p class="field-error hidden" data-error-for="phone" role="alert"></p>
    </div>

    <div class="form-field">
      <label class="form-label" for="contactSubjectSelect">Subject <span class="req-star" aria-hidden="true">*</span></label>
      <select
        id="contactSubjectSelect"
        name="subjectChoice"
        data-field="subjectChoice"
        class="form-control form-select-full"
        required
      >
        <option value="" selected disabled>Select a subject...</option>
        ${subjectOptionsHtml}
      </select>
      <p class="field-error hidden" data-error-for="subjectChoice" role="alert"></p>
    </div>

    <div class="form-field hidden" id="customSubjectField">
      <label class="form-label" for="contactCustomSubject">Custom Subject <span class="req-star" aria-hidden="true">*</span></label>
      <input
        type="text"
        id="contactCustomSubject"
        name="customSubject"
        data-field="customSubject"
        class="form-control"
        placeholder="Type your custom subject..."
      />
      <p class="field-error hidden" data-error-for="customSubject" role="alert"></p>
    </div>

    <div class="form-field">
      <label class="form-label" for="contactMessage">Message / Description <span class="req-star" aria-hidden="true">*</span></label>
      <textarea
        id="contactMessage"
        name="message"
        data-field="message"
        class="form-control form-textarea"
        rows="4"
        placeholder="Tell me about your enquiry, role, project or question..."
        required
      ></textarea>
      <p class="field-error hidden" data-error-for="message" role="alert"></p>
    </div>

    <div id="contactFormStatus" class="form-status hidden" role="status" aria-live="polite"></div>

    <button type="submit" id="contactSubmitBtn" class="btn-submit">
      <span class="btn-spinner hidden" id="contactSubmitSpinner" aria-hidden="true"></span>
      <span class="btn-submit-label">Submit Message</span>
    </button>

    <p class="form-privacy-note">Your information will only be used to respond to your enquiry.</p>
  `;

  // Searchable Country Picker wiring
  const pickerEl = form.querySelector("#countryPicker");
  const triggerBtn = form.querySelector("#countryPickerBtn");
  const dropdownEl = form.querySelector("#countryDropdown");
  const searchInput = form.querySelector("#countrySearchInput");
  const listEl = form.querySelector("#countryList");
  const flagSpan = form.querySelector("#selectedCountryFlag");
  const codeSpan = form.querySelector("#selectedCountryCode");
  const phoneInput = form.querySelector("#contactPhone");

  function renderCountryOptions(query) {
    const matches = filterCountryCallingCodes(query);
    listEl.innerHTML = "";

    if (matches.length === 0) {
      const empty = document.createElement("li");
      empty.className = "country-empty";
      empty.textContent = "No matching country or code";
      listEl.appendChild(empty);
      return;
    }

    matches.forEach((country) => {
      const li = document.createElement("li");
      const optBtn = document.createElement("button");
      optBtn.type = "button";
      optBtn.className = "country-option";
      optBtn.setAttribute("role", "option");
      const isSelected =
        country.code === selectedCountry.code && country.name === selectedCountry.name;
      optBtn.setAttribute("aria-selected", String(isSelected));
      if (isSelected) optBtn.classList.add("is-selected");

      optBtn.innerHTML =
        `<span class="country-option-flag">${country.flag}</span>` +
        `<span class="country-option-name">${country.name}</span>` +
        `<span class="country-option-code">${country.code}</span>`;

      optBtn.addEventListener("click", () => {
        selectedCountry = country;
        flagSpan.textContent = country.flag;
        codeSpan.textContent = country.code;
        closeCountryDropdown();
        setFieldError(form, "phone", "");
        if (phoneInput && typeof phoneInput.focus === "function") {
          phoneInput.focus();
        }
      });

      li.appendChild(optBtn);
      listEl.appendChild(li);
    });
  }

  function openCountryDropdown() {
    dropdownEl.classList.remove("hidden");
    triggerBtn.setAttribute("aria-expanded", "true");
    searchInput.value = "";
    renderCountryOptions("");
    setTimeout(() => {
      if (typeof searchInput.focus === "function") searchInput.focus();
    }, 10);
  }

  function closeCountryDropdown() {
    if (dropdownEl.classList.contains("hidden")) return;
    dropdownEl.classList.add("hidden");
    triggerBtn.setAttribute("aria-expanded", "false");
  }

  triggerBtn.addEventListener("click", () => {
    if (dropdownEl.classList.contains("hidden")) {
      openCountryDropdown();
    } else {
      closeCountryDropdown();
    }
  });

  searchInput.addEventListener("input", () => {
    renderCountryOptions(searchInput.value);
  });

  dropdownEl.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.stopPropagation();
      closeCountryDropdown();
      triggerBtn.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (!pickerEl.contains(event.target)) {
      closeCountryDropdown();
    }
  });

  // Subject dropdown + custom subject reveal
  const subjectSelect = form.querySelector("#contactSubjectSelect");
  const customSubjectField = form.querySelector("#customSubjectField");
  const customSubjectInput = form.querySelector("#contactCustomSubject");

  subjectSelect.addEventListener("change", () => {
    setFieldError(form, "subjectChoice", "");
    const isOther = subjectSelect.value === "Other";
    customSubjectField.classList.toggle("hidden", !isOther);
    customSubjectInput.required = isOther;
    if (isOther) {
      customSubjectInput.focus();
    } else {
      setFieldError(form, "customSubject", "");
    }
  });

  // Clear individual field errors as the visitor types
  ["fullName", "email", "phone", "customSubject", "message"].forEach((field) => {
    const input = form.querySelector(`[data-field="${field}"]`);
    if (input) {
      input.addEventListener("input", () => setFieldError(form, field, ""));
    }
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (isSubmittingContact) return;

    const statusEl = form.querySelector("#contactFormStatus");
    const submitBtn = form.querySelector("#contactSubmitBtn");
    const submitLabel = form.querySelector(".btn-submit-label");
    const spinnerEl = form.querySelector("#contactSubmitSpinner");

    const values = {
      fullName: form.querySelector("#contactName").value,
      email: form.querySelector("#contactEmail").value,
      countryCode: selectedCountry.code,
      countryName: selectedCountry.name,
      phone: phoneInput.value,
      subjectChoice: subjectSelect.value,
      customSubject: customSubjectInput.value,
      message: form.querySelector("#contactMessage").value,
    };

    const result = validateContactFormValues(values);

    ["fullName", "email", "phone", "subjectChoice", "customSubject", "message"].forEach((field) => {
      setFieldError(form, field, result.errors[field] || "");
    });

    if (!result.valid) {
      if (statusEl) {
        statusEl.className = "form-status form-status--error";
        statusEl.textContent = "Please fix the highlighted fields above before submitting.";
      }
      const firstInvalid = form.querySelector(".is-invalid");
      if (firstInvalid && typeof firstInvalid.focus === "function") {
        firstInvalid.focus();
      }
      return;
    }

    if (!isEmailJsConfigured()) {
      if (statusEl) {
        statusEl.className = "form-status form-status--error";
        statusEl.innerHTML = "";
        const msg = document.createElement("p");
        msg.textContent =
          "Online message delivery is temporarily unavailable. Please reach out directly by email while this form is being activated.";
        statusEl.appendChild(msg);

        const recipient =
          (SACHIN_BIO_CONFIG.emailjs && SACHIN_BIO_CONFIG.emailjs.toEmail) ||
          SACHIN_BIO_CONFIG.profile.contactEmail;
        if (recipient) {
          const actions = document.createElement("div");
          actions.className = "form-status-actions";
          const emailLink = document.createElement("a");
          emailLink.className = "status-action-link";
          emailLink.href = `mailto:${recipient}`;
          emailLink.textContent = recipient;
          actions.appendChild(emailLink);
          statusEl.appendChild(actions);
        }
      }
      return;
    }

    if (typeof emailjs === "undefined" || typeof emailjs.send !== "function") {
      if (statusEl) {
        statusEl.className = "form-status form-status--error";
        statusEl.textContent =
          "Unable to load the email service right now. Please check your internet connection and try again.";
      }
      return;
    }

    isSubmittingContact = true;
    if (submitBtn) submitBtn.disabled = true;
    if (spinnerEl) spinnerEl.classList.remove("hidden");
    if (submitLabel) submitLabel.textContent = "Sending Message...";
    if (statusEl) {
      statusEl.className = "form-status form-status--info";
      statusEl.textContent = "Sending your message directly to Sachin's inbox...";
    }

    try {
      const cfg = SACHIN_BIO_CONFIG.emailjs;
      if (!emailjsInitialized && typeof emailjs.init === "function") {
        emailjs.init({ publicKey: cfg.publicKey.trim() });
        emailjsInitialized = true;
      }

      const templateParams = buildEmailJsTemplateParams(result.cleaned);
      await emailjs.send(cfg.serviceId.trim(), cfg.templateId.trim(), templateParams, {
        publicKey: cfg.publicKey.trim(),
      });

      if (statusEl) {
        statusEl.className = "form-status form-status--ready";
        statusEl.textContent = "Your message has been submitted successfully!";
      }
      form.reset();
      selectedCountry = COUNTRY_CALLING_CODES[0];
      flagSpan.textContent = selectedCountry.flag;
      codeSpan.textContent = selectedCountry.code;
      customSubjectField.classList.add("hidden");
      customSubjectInput.required = false;
    } catch {
      if (statusEl) {
        statusEl.className = "form-status form-status--error";
        statusEl.textContent =
          "Failed to send your message. Your details have been preserved — please try again in a moment.";
      }
    } finally {
      isSubmittingContact = false;
      if (submitBtn) submitBtn.disabled = false;
      if (spinnerEl) spinnerEl.classList.add("hidden");
      if (submitLabel) submitLabel.textContent = "Submit Message";
    }
  });

  return form;
}

function openContactModal() {
  const modal = document.getElementById("contactModal");
  const body = document.getElementById("contactModalBody");
  const locationEl = document.getElementById("contactModalLocation");
  if (!modal || !body) return;

  lastFocusedElement = document.activeElement;
  if (locationEl) {
    locationEl.textContent = `${SACHIN_BIO_CONFIG.profile.location} · Direct Enquiry`;
  }

  // Render the contact form once so entered values persist if closed/reopened accidentally
  if (!body.querySelector("#contactForm")) {
    body.innerHTML = "";
    body.appendChild(buildContactFormDOM());
  }

  modal.classList.remove("hidden");
  const firstInput = body.querySelector("#contactName");
  if (firstInput && typeof firstInput.focus === "function") {
    firstInput.focus();
  }
}

function closeContactModal() {
  const modal = document.getElementById("contactModal");
  if (!modal || modal.classList.contains("hidden")) return;
  modal.classList.add("hidden");
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
}

async function copyTextToClipboard(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    showToast("Email copied to clipboard.");
  } catch {
    showToast("Could not copy automatically — please copy manually.");
  }
}

function initModalEvents() {
  const modal = document.getElementById("contactModal");
  const closeBtn = document.getElementById("closeContactModal");
  if (!modal) return;

  if (closeBtn) {
    closeBtn.addEventListener("click", closeContactModal);
  }

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeContactModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeContactModal();
    }
  });
}

/* ============================================================================
   Certificates Page Renderer
   ============================================================================ */

function renderCertificates() {
  const grid = document.getElementById("certsGrid");
  if (!grid) return;
  grid.innerHTML = "";

  SACHIN_BIO_CONFIG.certificates.forEach((cert) => {
    const card = document.createElement("article");
    card.className = "cert-card glass-surface";

    const info = document.createElement("div");
    info.className = "cert-info";

    const title = document.createElement("h2");
    title.className = "cert-title";
    title.textContent = cert.title;
    info.appendChild(title);

    if (cert.description) {
      const desc = document.createElement("p");
      desc.className = "cert-note";
      desc.textContent = cert.description;
      info.appendChild(desc);
    }

    card.appendChild(info);

    const certUrl = (cert.url || "").trim();
    if (certUrl) {
      const viewBtn = document.createElement("a");
      viewBtn.className = "cert-action-btn";
      viewBtn.href = certUrl;
      viewBtn.target = "_blank";
      viewBtn.rel = "noopener noreferrer";
      viewBtn.setAttribute("aria-label", `View ${cert.title} certificate in a new tab`);
      viewBtn.textContent = "View Certificate ↗";
      card.appendChild(viewBtn);
    }

    grid.appendChild(card);
  });
}

/* ============================================================================
   Projects Page Renderer
   ============================================================================ */

function renderProjects() {
  const grid = document.getElementById("projectsGrid");
  if (!grid) return;
  grid.innerHTML = "";

  (SACHIN_BIO_CONFIG.projects || []).forEach((project) => {
    const card = document.createElement("article");
    card.className = "project-card glass-surface";

    const header = document.createElement("div");
    header.className = "project-header";

    const titleGroup = document.createElement("div");
    titleGroup.className = "project-title-group";

    const title = document.createElement("h2");
    title.className = "project-title";
    title.textContent = project.name;
    titleGroup.appendChild(title);

    if (project.subtitle) {
      const subtitle = document.createElement("p");
      subtitle.className = "project-subtitle";
      subtitle.textContent = project.subtitle;
      titleGroup.appendChild(subtitle);
    }

    header.appendChild(titleGroup);

    const liveUrl = (project.liveUrl || "").trim();
    if (liveUrl) {
      const liveBtn = document.createElement("a");
      liveBtn.className = "cert-action-btn";
      liveBtn.href = liveUrl;
      liveBtn.target = "_blank";
      liveBtn.rel = "noopener noreferrer";
      liveBtn.setAttribute("aria-label", `Open ${project.name} live project in a new tab`);
      liveBtn.textContent = "Live Project ↗";
      header.appendChild(liveBtn);
    }

    card.appendChild(header);

    if (project.description) {
      const desc = document.createElement("p");
      desc.className = "project-desc";
      desc.textContent = project.description;
      card.appendChild(desc);
    }

    if (Array.isArray(project.technologies) && project.technologies.length > 0) {
      const techRow = document.createElement("div");
      techRow.className = "project-tech-list";
      techRow.setAttribute("aria-label", "Technologies");

      project.technologies.forEach((tech) => {
        const tag = document.createElement("span");
        tag.className = "project-tech-tag";

        const iconSvg = TECH_ICONS[String(tech || "").trim().toLowerCase()];
        if (iconSvg) {
          const iconSpan = document.createElement("span");
          iconSpan.className = "project-tech-icon";
          iconSpan.setAttribute("aria-hidden", "true");
          iconSpan.innerHTML = iconSvg;
          tag.appendChild(iconSpan);
        }

        const labelSpan = document.createElement("span");
        labelSpan.className = "project-tech-label";
        labelSpan.textContent = tech;
        tag.appendChild(labelSpan);

        techRow.appendChild(tag);
      });

      card.appendChild(techRow);
    }

    grid.appendChild(card);
  });
}

/* ============================================================================
   Living Rain Glass Window Engine (Multi-depth Rain + Glass Water Droplets)
   ============================================================================ */

function initLivingRainGlass() {
  const rainCanvas = document.getElementById("rainCanvas");
  const glassCanvas = document.getElementById("glassCanvas");
  if (!rainCanvas || !glassCanvas) return;

  const rainCtx = rainCanvas.getContext("2d");
  const glassCtx = glassCanvas.getContext("2d");
  if (!rainCtx || !glassCtx) return;

  const motionQuery = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : null;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let rafId = null;
  let lastTime = 0;
  let resizeTimer = null;

  const rainStreaks = [];
  const droplets = [];
  const trails = [];

  const MAX_TRAILS = 14;
  const WIND_RATIO = 0.06;

  // Offscreen static condensation micro-speck canvas for photographic window texture
  const mistCanvas = document.createElement("canvas");
  const mistCtx = mistCanvas.getContext ? mistCanvas.getContext("2d") : null;

  // Load scenery image for authentic spherical lens refraction inside glass droplets
  let sceneryImg = null;
  let sceneryReady = false;
  let coverRect = { scale: 1, ox: 0, oy: 0, iw: 1, ih: 1 };

  function updateCoverMapping() {
    if (!sceneryReady || !sceneryImg || !sceneryImg.naturalWidth) return;
    const iw = sceneryImg.naturalWidth;
    const ih = sceneryImg.naturalHeight;
    const scale = Math.max(width / iw, height / ih);
    coverRect = {
      scale,
      ox: (width - iw * scale) * 0.5,
      oy: (height - ih * scale) * 0.5,
      iw,
      ih,
    };
  }

  if (typeof Image !== "undefined") {
    const img = new Image();
    img.onload = () => {
      sceneryImg = img;
      sceneryReady = true;
      updateCoverMapping();
      renderFrame(0);
    };
    img.onerror = () => {
      if (!img.datasetFallbackUsed) {
        img.datasetFallbackUsed = true;
        img.src = resolveAssetPath("assets/images/rainy-day-scenery.jpg");
      }
    };
    img.src = resolveAssetPath("assets/images/rainy-day-scenery.webp");
  }

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function isInCenterColumn(x) {
    const safeHalf = width < 640 ? Math.max(115, width * 0.35) : Math.min(285, width * 0.31);
    return Math.abs(x - width * 0.5) < safeHalf;
  }

  function buildOrganicOutline(r, seedA, seedB, phase1, phase2, isMoving) {
    const steps = r >= 7 ? 16 : 12;
    const pts = [];
    for (let i = 0; i < steps; i++) {
      const theta = (i / steps) * Math.PI * 2;
      const lobe =
        1 +
        seedA * Math.cos(2 * theta + phase1) +
        seedB * Math.sin(3 * theta + phase2);
      const rad = r * lobe;
      // Subtle gravity settling: slightly fuller lower half without elongation
      const gravitySag = Math.max(0, Math.sin(theta)) * r * (isMoving ? 0.1 : 0.06);
      pts.push({
        x: Math.cos(theta) * rad,
        y: Math.sin(theta) * rad + gravitySag,
      });
    }
    return pts;
  }

  function createStreak(randomY) {
    const roll = Math.random();
    const depth = roll < 0.5 ? 0 : 1;
    const speed = depth === 0 ? rand(240, 330) : rand(350, 460);
    const length = depth === 0 ? rand(14, 22) : rand(20, 30);
    const alpha = depth === 0 ? rand(0.04, 0.08) : rand(0.06, 0.11);

    return {
      x: rand(-width * 0.06, width * 1.06),
      y: randomY ? rand(-height, height) : rand(-90, -15),
      speed,
      length,
      alpha,
      lineWidth: depth === 0 ? 0.75 : 1.0,
    };
  }

  function createDroplet(tier, allowMoving) {
    let x = rand(12, Math.max(28, width - 12));
    const preferOuter = tier === "large" || tier === "medium" || allowMoving;

    if (preferOuter && isInCenterColumn(x)) {
      const margin = width < 640 ? Math.max(36, width * 0.15) : Math.max(70, width * 0.5 - 285);
      x =
        Math.random() < 0.5
          ? rand(12, Math.max(20, margin))
          : rand(Math.min(width - 18, width - margin), width - 12);
    }

    const inCenter = isInCenterColumn(x);
    let r;
    if (tier === "large") {
      r = rand(8.0, 12.2);
    } else if (tier === "medium") {
      r = rand(5.2, 7.6);
    } else {
      r = inCenter ? rand(1.8, 3.0) : rand(2.2, 4.3);
    }

    const sliding = Boolean(allowMoving);
    const seedA = rand(0.03, 0.08);
    const seedB = rand(0.02, 0.06);
    const phase1 = rand(0, Math.PI * 2);
    const phase2 = rand(0, Math.PI * 2);
    const targetOpacity = rand(0.88, 0.98);

    return {
      x,
      y: rand(14, Math.max(52, height - 18)),
      r,
      baseSpeed: sliding ? rand(12, 25) : 0,
      vy: sliding ? rand(12, 22) : 0,
      vx: 0,
      driftBias: sliding ? rand(-3.2, 3.2) : 0,
      driftAmp: sliding ? rand(1.8, 4.2) : 0,
      driftFreq: sliding ? rand(0.9, 1.8) : 1,
      stickFreq: sliding ? rand(0.8, 1.5) : 1,
      sliding,
      phase: rand(0, Math.PI * 2),
      trailTimer: 0,
      opacity: targetOpacity,
      targetOpacity,
      pts: buildOrganicOutline(r, seedA, seedB, phase1, phase2, sliding),
      seedA,
      seedB,
      phase1,
      phase2,
    };
  }

  function renderCondensationMist() {
    if (!mistCtx) return;
    mistCanvas.width = Math.floor(width * dpr);
    mistCanvas.height = Math.floor(height * dpr);
    mistCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    mistCtx.clearRect(0, 0, width, height);

    const isMobile = width < 640;
    const totalSpecks = isMobile ? 280 : 640;

    // Organic moisture clusters biased toward window panes & edges
    const clusterCenters = [];
    const clusterCount = isMobile ? 5 : 9;
    for (let c = 0; c < clusterCount; c++) {
      let cx = rand(0, width);
      if (isInCenterColumn(cx)) {
        cx = Math.random() < 0.5 ? rand(0, width * 0.24) : rand(width * 0.76, width);
      }
      clusterCenters.push({
        x: cx,
        y: rand(0, height),
        spread: rand(90, isMobile ? 160 : 250),
      });
    }

    for (let i = 0; i < totalSpecks; i++) {
      let x;
      let y;
      if (i < totalSpecks * 0.65) {
        const cl = clusterCenters[i % clusterCenters.length];
        const angle = rand(0, Math.PI * 2);
        const dist = Math.pow(Math.random(), 0.7) * cl.spread;
        x = cl.x + Math.cos(angle) * dist;
        y = cl.y + Math.sin(angle) * dist;
      } else {
        x = rand(0, width);
        y = rand(0, height);
      }

      if (x < 2 || x > width - 2 || y < 2 || y > height - 2) continue;
      if (isInCenterColumn(x) && Math.random() < 0.72) continue;

      const r = Math.random() < 0.74 ? rand(0.65, 1.45) : rand(1.5, 2.5);

      // Dual-tone condensation speck (dark upper/refraction rim + bright lower glint, zero outline)
      mistCtx.fillStyle = `rgba(6, 14, 20, ${rand(0.22, 0.42)})`;
      mistCtx.beginPath();
      mistCtx.arc(x, y - r * 0.2, r, 0, Math.PI * 2);
      mistCtx.fill();

      mistCtx.fillStyle = `rgba(245, 252, 255, ${rand(0.32, 0.62)})`;
      mistCtx.beginPath();
      mistCtx.arc(x + r * 0.12, y + r * 0.28, r * 0.62, 0, Math.PI * 2);
      mistCtx.fill();
    }
  }

  function resetScenePools() {
    const isMobile = width < 640;
    const rainCount = isMobile ? 24 : 40;
    const smallCount = isMobile ? 18 : 34;
    const mediumCount = isMobile ? 10 : 22;
    const largeCount = isMobile ? 4 : 8;
    // 4-6 moving droplets on desktop (3 large + 2 medium), 2-3 on mobile (2 large + 1 medium)
    const movingLarge = isMobile ? 2 : 3;
    const movingMedium = isMobile ? 1 : 2;

    rainStreaks.length = 0;
    for (let i = 0; i < rainCount; i++) {
      rainStreaks.push(createStreak(true));
    }

    droplets.length = 0;
    for (let i = 0; i < smallCount; i++) droplets.push(createDroplet("small", false));
    for (let i = 0; i < mediumCount; i++) {
      droplets.push(createDroplet("medium", i < movingMedium));
    }
    for (let i = 0; i < largeCount; i++) {
      droplets.push(createDroplet("large", i < movingLarge));
    }

    trails.length = 0;
    renderCondensationMist();
  }

  function resizeCanvases() {
    width = window.innerWidth || document.documentElement.clientWidth || 375;
    height = window.innerHeight || document.documentElement.clientHeight || 667;
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    [rainCanvas, glassCanvas].forEach((canvas) => {
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    });

    rainCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    glassCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    updateCoverMapping();
    resetScenePools();
    renderFrame(0);
  }

  function spawnTrailPoint(x, y, radius) {
    if (trails.length >= MAX_TRAILS) {
      trails.shift();
    }
    trails.push({
      x,
      y,
      w: Math.max(0.8, Math.min(1.4, radius * 0.12)),
      life: 1.0,
      decay: rand(1.4, 1.9),
    });
  }

  function updateRain(dt) {
    for (let i = 0; i < rainStreaks.length; i++) {
      const s = rainStreaks[i];
      s.y += s.speed * dt;
      s.x += s.speed * WIND_RATIO * dt;
      if (s.y - s.length > height + 20) {
        rainStreaks[i] = createStreak(false);
      }
    }
  }

  function updateGlassDroplets(dt, nowSec) {
    for (let i = trails.length - 1; i >= 0; i--) {
      trails[i].life -= trails[i].decay * dt;
      if (trails[i].life <= 0) {
        trails.splice(i, 1);
      }
    }

    for (let i = 0; i < droplets.length; i++) {
      const d = droplets[i];

      // Smooth fade-in for newly replenished stationary droplets (avoids sudden pop)
      if (d.opacity < d.targetOpacity) {
        d.opacity = Math.min(d.targetOpacity, d.opacity + dt * 0.65);
      }

      if (!d.sliding) continue;

      // Noticeable, organic slow stick-slip slide with per-droplet speed & direction
      const stickSlip = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(nowSec * d.stickFreq + d.phase));
      const targetVy = d.baseSpeed * stickSlip;
      d.vy += (targetVy - d.vy) * Math.min(1, dt * 3.0);
      d.vx = d.driftBias + Math.sin(nowSec * d.driftFreq + d.phase) * d.driftAmp;

      d.y += d.vy * dt;
      d.x += d.vx * dt;

      // Keep moving droplets softly within horizontal bounds
      if (d.x < d.r + 6) {
        d.x = d.r + 6;
        d.driftBias = Math.abs(d.driftBias);
      } else if (d.x > width - d.r - 6) {
        d.x = width - d.r - 6;
        d.driftBias = -Math.abs(d.driftBias);
      }

      d.trailTimer += d.vy * dt;
      if (d.trailTimer >= 14) {
        d.trailTimer = 0;
        spawnTrailPoint(d.x, d.y - d.r * 0.85, d.r);
      }

      // Occasional gentle merging with nearby smaller stationary droplets
      for (let j = 0; j < droplets.length; j++) {
        if (i === j) continue;
        const other = droplets[j];
        if (other.opacity < 0.5) continue;
        const dx = d.x - other.x;
        const dy = d.y - other.y;
        const hitDist = d.r + other.r * 0.85;
        if (dx * dx + dy * dy <= hitDist * hitDist && d.r >= other.r) {
          d.r = Math.min(14.0, Math.hypot(d.r, other.r * 0.48));
          d.baseSpeed = Math.min(30, d.baseSpeed + other.r * 0.45);
          d.pts = buildOrganicOutline(d.r, d.seedA, d.seedB, d.phase1, d.phase2, true);
          const tier = other.r >= 5.2 ? "medium" : "small";
          const replacement = createDroplet(tier, false);
          replacement.opacity = 0;
          droplets[j] = replacement;
        }
      }

      // Smoothly re-enter from above the top viewport edge (no visible reset/teleport)
      if (d.y - d.r > height + 18) {
        const tier = d.r >= 8.0 ? "large" : "medium";
        const fresh = createDroplet(tier, true);
        fresh.y = -fresh.r - rand(8, 36);
        droplets[i] = fresh;
      }
    }
  }

  function drawRain() {
    rainCtx.clearRect(0, 0, width, height);
    rainCtx.lineCap = "round";

    for (let i = 0; i < rainStreaks.length; i++) {
      const s = rainStreaks[i];
      rainCtx.strokeStyle = `rgba(232, 244, 252, ${s.alpha})`;
      rainCtx.lineWidth = s.lineWidth;
      rainCtx.beginPath();
      rainCtx.moveTo(s.x, s.y);
      rainCtx.lineTo(s.x - s.length * WIND_RATIO, s.y - s.length);
      rainCtx.stroke();
    }
  }

  function traceOrganicPath(ctx, pts) {
    const len = pts.length;
    const firstMidX = (pts[len - 1].x + pts[0].x) * 0.5;
    const firstMidY = (pts[len - 1].y + pts[0].y) * 0.5;
    ctx.beginPath();
    ctx.moveTo(firstMidX, firstMidY);
    for (let i = 0; i < len; i++) {
      const next = pts[(i + 1) % len];
      const midX = (pts[i].x + next.x) * 0.5;
      const midY = (pts[i].y + next.y) * 0.5;
      ctx.quadraticCurveTo(pts[i].x, pts[i].y, midX, midY);
    }
    ctx.closePath();
  }

  function drawDroplet(d) {
    const r = d.r;

    glassCtx.save();
    glassCtx.translate(d.x, d.y);
    glassCtx.globalAlpha = d.opacity;

    // 1. Soft external contact shadow beneath bead (attaches bead to glass pane)
    glassCtx.save();
    glassCtx.translate(r * 0.08, r * 0.18);
    traceOrganicPath(glassCtx, d.pts);
    glassCtx.fillStyle = r >= 5.5 ? "rgba(6, 14, 20, 0.34)" : "rgba(6, 14, 20, 0.24)";
    glassCtx.fill();
    glassCtx.restore();

    // 2. Clipped optical refraction & realistic dark-top / bright-bottom shading (NO white outline)
    glassCtx.save();
    traceOrganicPath(glassCtx, d.pts);
    glassCtx.clip();

    if (sceneryReady && sceneryImg && r >= 3.2) {
      const sampleSpan = Math.max(24, r * 3.6);
      const sx = Math.max(
        0,
        Math.min(coverRect.iw - sampleSpan, (d.x - coverRect.ox) / coverRect.scale - sampleSpan * 0.5)
      );
      const sy = Math.max(
        0,
        Math.min(coverRect.ih - sampleSpan, (d.y - coverRect.oy) / coverRect.scale - sampleSpan * 0.5)
      );
      glassCtx.save();
      glassCtx.scale(1, -1);
      glassCtx.globalAlpha = 0.96;
      glassCtx.drawImage(
        sceneryImg,
        sx,
        sy,
        sampleSpan,
        sampleSpan,
        -r * 1.18,
        -r * 1.18,
        r * 2.36,
        r * 2.36
      );
      glassCtx.restore();
    } else {
      const bodyGrad = glassCtx.createLinearGradient(0, -r, 0, r);
      bodyGrad.addColorStop(0, "rgba(18, 32, 40, 0.45)");
      bodyGrad.addColorStop(0.5, "rgba(160, 188, 204, 0.14)");
      bodyGrad.addColorStop(1, "rgba(235, 246, 252, 0.38)");
      glassCtx.fillStyle = bodyGrad;
      glassCtx.fillRect(-r * 1.25, -r * 1.25, r * 2.5, r * 2.5);
    }

    // Internal total-internal-reflection upper shadow crescent (authentic water bead depth)
    const upperShade = glassCtx.createRadialGradient(0, r * 0.25, r * 0.45, 0, -r * 0.05, r * 1.12);
    upperShade.addColorStop(0, "rgba(255, 255, 255, 0)");
    upperShade.addColorStop(0.72, "rgba(10, 22, 30, 0.22)");
    upperShade.addColorStop(1, "rgba(4, 12, 18, 0.62)");
    glassCtx.fillStyle = upperShade;
    glassCtx.fillRect(-r * 1.25, -r * 1.25, r * 2.5, r * 2.5);

    // Lower concentrated light caustic focus inside bottom curve
    const caustic = glassCtx.createRadialGradient(0, r * 0.56, r * 0.04, 0, r * 0.52, r * 0.68);
    caustic.addColorStop(0, "rgba(255, 255, 255, 0.64)");
    caustic.addColorStop(0.55, "rgba(224, 244, 255, 0.24)");
    caustic.addColorStop(1, "rgba(255, 255, 255, 0)");
    glassCtx.fillStyle = caustic;
    glassCtx.beginPath();
    glassCtx.ellipse(0, r * 0.54, r * 0.64, r * 0.34, 0, 0, Math.PI * 2);
    glassCtx.fill();

    glassCtx.restore();

    // 3. Subtle dark edge meniscus (zero artificial white outline)
    traceOrganicPath(glassCtx, d.pts);
    glassCtx.strokeStyle = "rgba(6, 16, 22, 0.28)";
    glassCtx.lineWidth = 0.6;
    glassCtx.stroke();

    // 4. Tiny sharp specular pinpoints (window light reflection)
    const glintR = Math.max(0.55, r * 0.16);
    glassCtx.fillStyle = "rgba(255, 255, 255, 0.9)";
    glassCtx.beginPath();
    glassCtx.ellipse(-r * 0.34, -r * 0.36, glintR * 1.2, glintR * 0.78, -0.5, 0, Math.PI * 2);
    glassCtx.fill();

    if (r >= 5.5) {
      glassCtx.fillStyle = "rgba(255, 255, 255, 0.55)";
      glassCtx.beginPath();
      glassCtx.arc(r * 0.24, r * 0.44, glintR * 0.48, 0, Math.PI * 2);
      glassCtx.fill();
    }

    glassCtx.restore();
  }

  function drawGlass() {
    glassCtx.clearRect(0, 0, width, height);

    if (mistCtx) {
      glassCtx.drawImage(mistCanvas, 0, 0, width, height);
    }

    glassCtx.lineCap = "round";
    for (let i = 0; i < trails.length; i++) {
      const t = trails[i];
      glassCtx.strokeStyle = `rgba(235, 248, 255, ${t.life * 0.1})`;
      glassCtx.lineWidth = t.w;
      glassCtx.beginPath();
      glassCtx.moveTo(t.x, t.y);
      glassCtx.lineTo(t.x, t.y + 2);
      glassCtx.stroke();
    }

    for (let i = 0; i < droplets.length; i++) {
      drawDroplet(droplets[i]);
    }
  }

  function renderFrame(nowSec) {
    drawRain();
    drawGlass();
    void nowSec;
  }

  function tick(timestamp) {
    if (document.hidden || (motionQuery && motionQuery.matches)) {
      rafId = null;
      return;
    }

    if (!lastTime) lastTime = timestamp;
    const dt = Math.min(0.05, Math.max(0.001, (timestamp - lastTime) / 1000));
    lastTime = timestamp;
    const nowSec = timestamp / 1000;

    updateRain(dt);
    updateGlassDroplets(dt, nowSec);
    renderFrame(nowSec);

    rafId = window.requestAnimationFrame(tick);
  }

  function startLoop() {
    if (motionQuery && motionQuery.matches) {
      stopLoop();
      renderFrame(0);
      return;
    }
    if (rafId !== null || document.hidden) return;
    lastTime = 0;
    rafId = window.requestAnimationFrame(tick);
  }

  function stopLoop() {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      resizeCanvases();
      startLoop();
    }, 150);
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopLoop();
    } else {
      startLoop();
    }
  });

  if (motionQuery && typeof motionQuery.addEventListener === "function") {
    motionQuery.addEventListener("change", () => {
      if (motionQuery.matches) {
        stopLoop();
        renderFrame(0);
      } else {
        startLoop();
      }
    });
  }

  resizeCanvases();
  startLoop();
}

/* ============================================================================
   Bootstrap
   ============================================================================ */

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const footerNameEl = document.getElementById("footerName");
  if (footerNameEl) {
    footerNameEl.textContent = SACHIN_BIO_CONFIG.profile.name;
  }

  renderProfile();
  renderSocials();
  renderMainLinks();
  renderCertificates();
  renderProjects();
  initModalEvents();
  initLivingRainGlass();
});
