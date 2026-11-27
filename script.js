/* ─────────────────────────────────────────
   MAsipOri — script.js  v2.0
   ───────────────────────────────────────── */

/* ════════════════════════════════════════
   ✏️  KONFIGURASI — EDIT BAGIAN INI
   ════════════════════════════════════════ */

const CONFIG = {
  /* Profil */
  name:        "MAsipOri",
  tagline:     "Content Creator · YouTube & TikTok",
  bio:         "Konten original, authentic, dan seru! Subscribe & follow biar nggak ketinggalan.",

  /* Links */
  links: {
    youtube:   "https://youtube.com/@masipori",
    tiktok:    "https://www.tiktok.com/@masiporigin",
    saweria:   "https://saweria.co/MasipOri",
    trakteer:  "https://trakteer.id/MAsipOri/gift",
  },

  /* Username untuk foto profil (tanpa @) */
  usernames: {
    youtube:   "MAsipOri",
    tiktok:    "masiporigin",
  },

  /* Subscriber count (isi manual atau biarkan "—") */
  stats: {
    youtube:   "—",    // contoh: "1.2K", "50K", "1.2M"
    tiktok:    "—",    // contoh: "10K"
  },
};

/* ════════════════════════════════════════
   Jangan ubah kode di bawah ini
   kecuali kamu tahu yang kamu lakukan
   ════════════════════════════════════════ */

document.addEventListener("DOMContentLoaded", () => {

  /* ── 1. THEME TOGGLE ── */
  initTheme();

  /* ── 2. INJECT LINKS ── */
  injectLinks();

  /* ── 3. LOAD AVATAR PROFIL ── */
  loadAvatars();

  /* ── 4. STATS ── */
  updateStats();

  /* ── 5. RIPPLE EFFECT ── */
  initRipple();

  /* ── 6. KEYBOARD ACCESSIBILITY ── */
  initKeyboard();

  /* ── 7. COPY LINK on long-press (mobile) ── */
  initLongPress();

  /* ── 8. PAGE VISIBILITY — pause animations ── */
  initVisibilityPause();

});

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   THEME TOGGLE
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
function initTheme() {
  const btn  = document.getElementById("themeToggle");
  const root = document.documentElement;

  /* Ambil saved theme atau gunakan sistem */
  let saved;
  try { saved = localStorage.getItem("masipori-theme"); } catch (e) { saved = null; }

  if (saved) {
    root.setAttribute("data-theme", saved);
  } else {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    root.setAttribute("data-theme", prefersDark ? "dark" : "light");
  }

  btn?.addEventListener("click", () => {
    const current = root.getAttribute("data-theme");
    const next    = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("masipori-theme", next); } catch (e) {}
    showToast(next === "dark" ? "🌙 Mode gelap aktif" : "☀️ Mode terang aktif");
  });

  /* Listen to system preference change */
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
    let saved2;
    try { saved2 = localStorage.getItem("masipori-theme"); } catch (err) { saved2 = null; }
    if (!saved2) {
      root.setAttribute("data-theme", e.matches ? "dark" : "light");
    }
  });
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   INJECT LINKS
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
function injectLinks() {
  const map = {
    "card--youtube":  CONFIG.links.youtube,
    "card--tiktok":   CONFIG.links.tiktok,
    "card--donate1":  CONFIG.links.saweria,
    "card--donate2":  CONFIG.links.trakteer,
  };

  document.querySelectorAll("a.card").forEach((card) => {
    for (const [cls, url] of Object.entries(map)) {
      if (card.classList.contains(cls) && url) {
        card.href = url;
        break;
      }
    }

    /* Guard: peringatkan kalau link belum diisi */
    card.addEventListener("click", (e) => {
      if (!card.href || card.href === "#" || card.href.includes("#LINK_")) {
        e.preventDefault();
        const label = card.querySelector(".card__platform")?.textContent || "Link ini";
        showToast(`⚠️ ${label} belum diatur di script.js`);
      }
    });
  });
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   LOAD AVATARS
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
function loadAvatars() {
  /* Hero avatar — coba YouTube dulu */
  const heroImg = document.getElementById("hero-avatar");
  if (heroImg) {
    heroImg.src = `https://unavatar.io/youtube/${encodeURIComponent(CONFIG.usernames.youtube)}`;
    heroImg.onerror = () => handleAvatarError(heroImg);
  }

  /* YouTube card avatar */
  const ytImg = document.getElementById("yt-avatar");
  if (ytImg && CONFIG.usernames.youtube) {
    ytImg.src = `https://unavatar.io/youtube/${encodeURIComponent(CONFIG.usernames.youtube)}`;
  }

  /* TikTok card avatar */
  const ttImg = document.getElementById("tt-avatar");
  if (ttImg && CONFIG.usernames.tiktok) {
    ttImg.src = `https://unavatar.io/tiktok/${encodeURIComponent(CONFIG.usernames.tiktok)}`;
  }
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   STATS
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
function updateStats() {
  const ytEl = document.getElementById("statYT");
  const ttEl = document.getElementById("statTT");

  if (ytEl && CONFIG.stats.youtube) ytEl.textContent = CONFIG.stats.youtube;
  if (ttEl && CONFIG.stats.tiktok)  ttEl.textContent = CONFIG.stats.tiktok;
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   RIPPLE EFFECT
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
function initRipple() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  /* Inject keyframe once */
  if (!document.getElementById("ripple-style")) {
    const s = document.createElement("style");
    s.id = "ripple-style";
    s.textContent = `@keyframes ripple-anim { to { transform: scale(1); opacity: 0; } }`;
    document.head.appendChild(s);
  }

  document.querySelectorAll("a.card, .video-card").forEach((el) => {
    el.addEventListener("pointerdown", (e) => {
      const existing = el.querySelector(".ripple");
      if (existing) existing.remove();

      const rect = el.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 1.6;
      const x    = e.clientX - rect.left - size / 2;
      const y    = e.clientY - rect.top  - size / 2;

      const ripple = document.createElement("span");
      ripple.className = "ripple";
      Object.assign(ripple.style, {
        position:      "absolute",
        width:         `${size}px`,
        height:        `${size}px`,
        left:          `${x}px`,
        top:           `${y}px`,
        borderRadius:  "50%",
        background:    "rgba(255,255,255,.06)",
        transform:     "scale(0)",
        animation:     "ripple-anim .55s ease-out forwards",
        pointerEvents: "none",
        zIndex:        "0",
      });

      el.appendChild(ripple);
      ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
    });
  });
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   KEYBOARD ACCESSIBILITY
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
function initKeyboard() {
  document.querySelectorAll("a.card").forEach((card) => {
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        card.click();
      }
    });
  });
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   LONG PRESS → COPY LINK
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
function initLongPress() {
  let timer = null;

  document.querySelectorAll("a.card").forEach((card) => {
    card.addEventListener("pointerdown", () => {
      timer = setTimeout(() => {
        const url = card.href;
        if (!url || url.includes("#")) return;
        try {
          navigator.clipboard.writeText(url).then(() => {
            showToast("🔗 Link disalin!");
          }).catch(() => {
            /* fallback: select text */
            const dummy = document.createElement("input");
            dummy.value = url;
            document.body.appendChild(dummy);
            dummy.select();
            document.execCommand("copy");
            document.body.removeChild(dummy);
            showToast("🔗 Link disalin!");
          });
        } catch (e) {}
      }, 600);
    });

    const cancel = () => { if (timer) { clearTimeout(timer); timer = null; } };
    card.addEventListener("pointerup",    cancel);
    card.addEventListener("pointercancel", cancel);
    card.addEventListener("pointermove",  cancel);
  });
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   PAGE VISIBILITY
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
function initVisibilityPause() {
  const ring = document.querySelector(".avatar-ring-outer");
  if (!ring) return;

  document.addEventListener("visibilitychange", () => {
    ring.style.animationPlayState = document.hidden ? "paused" : "running";
  });
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   HELPERS
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
function handleAvatarError(img) {
  /* Hero avatar error handling */
  img.style.display = "none";
  const fallback = document.getElementById("avatar-fallback");
  if (fallback) {
    fallback.style.display = "flex";
  }
}

/* Make global for onerror attribute */
window.handleAvatarError = handleAvatarError;

let toastTimer = null;
function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.textContent = msg;
  toast.classList.add("show");

  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

/* Format angka: 1200 → "1.2K" */
function fmtNum(n) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1).replace(".0", "") + "M";
  if (n >= 1_000)     return (n / 1_000).toFixed(1).replace(".0", "") + "K";
  return String(n);
}
