import { SITE_DATA } from "../data/profile.js";

const BUILD_VERSION = "__BUILD_VERSION__";

async function ensureFreshBuild() {
  if (BUILD_VERSION.startsWith("__")) return;
  try {
    const res = await fetch(`./version.json?_=${Date.now()}`, {
      cache: "no-store",
    });
    if (!res.ok) return;
    const data = await res.json();
    if (
      data?.version &&
      data.version !== BUILD_VERSION &&
      sessionStorage.getItem("site_build_ver") !== data.version
    ) {
      sessionStorage.setItem("site_build_ver", data.version);
      await fetch(window.location.href.split("#")[0], { cache: "reload" });
      window.location.reload();
    }
  } catch {
    // Ignore transient network errors
  }
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderPublications() {
  const el = document.getElementById("pub-list");
  if (!el) return;

  el.innerHTML = SITE_DATA.publications
    .map((p) => {
      const awardHtml = p.award
        ? `<span class="award-badge">🏅 ${escapeHtml(p.award)}</span>`
        : "";
      const linksHtml = (p.links || [])
        .map(
          (l) =>
            `<a class="pub-link" href="${escapeHtml(
              l.url
            )}" target="_blank" rel="noopener">${escapeHtml(l.label)}</a>`
        )
        .join("");

      return `
        <article class="pub-row">
          <button
            type="button"
            class="pub-thumb"
            data-lightbox-src="${escapeHtml(p.thumbnail)}"
            data-lightbox-title="${escapeHtml(p.title)}"
            aria-label="Preview figure for ${escapeHtml(p.title)}"
          >
            <img src="${escapeHtml(p.thumbnail)}" alt="${escapeHtml(p.title)}" loading="lazy" />
          </button>

          <div>
            <div class="pub-meta-top">
              <span class="venue-badge">${escapeHtml(p.venue)}</span>
              ${awardHtml}
            </div>
            <h3 class="pub-title">
              <a href="${escapeHtml(p.mainUrl)}" target="_blank" rel="noopener">${escapeHtml(
                p.title
              )}</a>
            </h3>
            <p class="pub-authors">${p.authors}</p>
            <div class="pub-links">${linksHtml}</div>
          </div>
        </article>`;
    })
    .join("");
}

function renderSidebar() {
  const newsEl = document.getElementById("news-list");
  if (newsEl) {
    newsEl.innerHTML = SITE_DATA.news
      .map(
        (n) =>
          `<li><span class="news-date">${escapeHtml(n.date)}</span> - ${n.html}</li>`
      )
      .join("");
  }

  const tlEl = document.getElementById("sidebar-timeline");
  if (tlEl) {
    tlEl.innerHTML = SITE_DATA.timeline
      .map(
        (t) => `
        <div class="tl-item">
          <div class="tl-top">
            <span class="tl-org">${escapeHtml(t.org)}</span>
            <span class="tl-period">${escapeHtml(t.period)}</span>
          </div>
          <div class="tl-role">${escapeHtml(t.role)}</div>
        </div>`
      )
      .join("");
  }

  const honorsEl = document.getElementById("honors-list");
  if (honorsEl) {
    honorsEl.innerHTML = SITE_DATA.honors
      .map(
        (h) => `
        <li>
          <span class="honor-year">${escapeHtml(h.year)}</span>
          <span>${escapeHtml(h.title)}</span>
        </li>`
      )
      .join("");
  }
}

function openLightbox(src, title) {
  const overlay = document.getElementById("lightbox-overlay");
  const img = document.getElementById("lightbox-img");
  const caption = document.getElementById("lightbox-caption");
  if (!overlay || !img || !caption) return;
  img.src = src;
  img.alt = title;
  caption.textContent = title;
  overlay.hidden = false;
}

function closeLightbox() {
  const overlay = document.getElementById("lightbox-overlay");
  if (overlay) overlay.hidden = true;
}

function init() {
  ensureFreshBuild();
  renderPublications();
  renderSidebar();

  const header = document.getElementById("site-header");
  if (header) {
    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 32);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  const portrait = document.getElementById("hero-portrait");
  if (portrait) {
    portrait.addEventListener(
      "error",
      () => {
        if (portrait.src !== SITE_DATA.identity.avatarFallbackUrl) {
          portrait.src = SITE_DATA.identity.avatarFallbackUrl;
        }
      },
      { once: true }
    );
  }

  document.addEventListener("click", (e) => {
    const thumb = e.target.closest("[data-lightbox-src]");
    if (thumb) {
      openLightbox(
        thumb.getAttribute("data-lightbox-src"),
        thumb.getAttribute("data-lightbox-title")
      );
      return;
    }
    if (e.target.closest("#lightbox-close") || e.target.id === "lightbox-overlay") {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });
}

init();
