import { PROFILE_DATA, applyLiveMetrics } from "../data/profile.js";
import { escapeHtml, ICONS, copyToClipboard } from "./utils.js";
import { renderProfileView } from "./views/profileView.js";
import {
  renderItemDetailView,
  renderGamesView,
  renderBadgesView,
  renderScreenshotsView,
  renderWishlistView,
  renderAboutView,
} from "./views/subpagesView.js";

const state = {
  statusExpanded: false,
  gamesSearch: "",
};

function parseRoute() {
  const raw = window.location.hash.replace(/^#/, "") || "/";
  const [pathPart, queryPart = ""] = raw.split("?");
  const segments = pathPart.split("/").filter(Boolean);
  const query = new URLSearchParams(queryPart);
  return { path: pathPart, segments, query };
}

function renderGlobalHeader(route) {
  const seg = route.segments[0] || "";
  const isProfile = seg === "" || ["screenshots", "wishlist"].includes(seg);
  const isPapers = seg === "games" || seg === "item";
  const isBadges = seg === "badges";
  const isAbout = seg === "about";

  return `
    <div class="global_header_inner">
      <nav class="supernav_container" aria-label="Main Navigation">
        <a href="#/" class="supernav_item ${isProfile ? "active" : ""}">
          PROFILE
        </a>
        <a href="#/games" class="supernav_item ${isPapers ? "active" : ""}">
          PUBLICATIONS
        </a>
        <a href="#/badges" class="supernav_item ${isBadges ? "active" : ""}">
          HONORS
        </a>
        <a href="#/about" class="supernav_item ${isAbout ? "active" : ""}">
          ABOUT
        </a>
      </nav>
    </div>
  `;
}

function renderFooter() {
  return `
    <div class="steam_footer_inner">
      <div class="footer_brand_col">
        <div class="footer_logos">
          <span style="font-size:15px; font-weight:600; letter-spacing:0.12em; color:#c6d4df;">JIAYI YE</span>
          <span class="footer_valve_badge">WESTLAKE</span>
        </div>
        <p class="footer_copyright">
          © 2026 Jiayi Ye · Westlake University · Large Language Models, Human-AI Interaction &amp; Social Computing.
        </p>
        <div class="footer_social_row">
          <a href="${escapeHtml(PROFILE_DATA.identity.scholarUrl)}" target="_blank" rel="noopener" class="footer_social_link">Google Scholar ↗</a>
          <a href="#/games" class="footer_social_link">Papers</a>
          <a href="#/about" class="footer_social_link">About</a>
        </div>
      </div>

      <div class="footer_nav_cols" style="grid-template-columns: repeat(3, minmax(110px, 1fr));">
        <div class="footer_nav_col">
          <h4>PROFILE</h4>
          <ul>
            <li><a href="#/">Profile Home</a></li>
            <li><a href="#/games">All 10 Papers</a></li>
            <li><a href="#/badges">Honors</a></li>
            <li><a href="#/about">About</a></li>
          </ul>
        </div>
        <div class="footer_nav_col">
          <h4>FEATURED</h4>
          <ul>
            <li><a href="#/item/chi26-vtuber">AI VTuber (CHI '26)</a></li>
            <li><a href="#/item/iclr25-calm">CALM (ICLR '25)</a></li>
            <li><a href="#/item/iclr26-trustgen">TrustGen (ICLR '26)</a></li>
            <li><a href="#/item/arxiv26-narra">NARRA-Gym (arXiv '26)</a></li>
          </ul>
        </div>
        <div class="footer_nav_col">
          <h4>RESEARCH</h4>
          <ul>
            <li><a href="#/screenshots">Citations (${PROFILE_DATA.identity.metrics.citationsAll})</a></li>
            <li><a href="#/wishlist">Research Agenda</a></li>
            <li><a href="${escapeHtml(PROFILE_DATA.identity.scholarUrl)}" target="_blank" rel="noopener">Google Scholar ↗</a></li>
          </ul>
        </div>
      </div>
    </div>
  `;
}

function renderApp({ preserveScroll = false } = {}) {
  const route = parseRoute();
  const headerEl = document.getElementById("global-header");
  const shellEl = document.getElementById("profile-page-shell");
  const footerEl = document.getElementById("steam-footer");

  headerEl.innerHTML = renderGlobalHeader(route);
  footerEl.innerHTML = renderFooter();
  shellEl.style.backgroundImage = `url('${PROFILE_DATA.identity.backgroundUrl}')`;

  const [section, param] = route.segments;
  let html = "";

  switch (section) {
    case "item":
      html = renderItemDetailView(PROFILE_DATA, param);
      break;
    case "games":
      html = renderGamesView(PROFILE_DATA, route.query, state);
      break;
    case "badges":
      html = renderBadgesView(PROFILE_DATA);
      break;
    case "screenshots":
      html = renderScreenshotsView(PROFILE_DATA);
      break;
    case "wishlist":
      html = renderWishlistView(PROFILE_DATA);
      break;
    case "about":
      html = renderAboutView(PROFILE_DATA);
      break;
    default:
      html = renderProfileView(PROFILE_DATA, state);
      break;
  }

  shellEl.innerHTML = html;
  hideTooltip();

  if (!preserveScroll) {
    window.scrollTo({ top: 0, behavior: "instant" });
  }
}

/* ==========================================================================
   Floating Steam Dark Tooltip Engine
   ========================================================================== */
const tooltipEl = document.getElementById("steam-tooltip");

function showTooltip(target, event) {
  const title = target.getAttribute("data-tip-title");
  if (!title || !tooltipEl) return;
  const sub = target.getAttribute("data-tip-sub") || "";
  const desc = target.getAttribute("data-tip-desc") || "";
  const img = target.getAttribute("data-tip-img") || "";

  tooltipEl.innerHTML = `
    <div class="steam_tooltip_head">
      ${img ? `<img class="steam_tooltip_img" src="${escapeHtml(img)}" alt="" />` : ""}
      <div>
        <div class="steam_tooltip_title">${escapeHtml(title)}</div>
        ${sub ? `<div class="steam_tooltip_sub">${escapeHtml(sub)}</div>` : ""}
      </div>
    </div>
    ${desc ? `<div class="steam_tooltip_desc">${escapeHtml(desc)}</div>` : ""}
  `;
  tooltipEl.classList.add("visible");
  positionTooltip(event);
}

function positionTooltip(event) {
  if (!tooltipEl || !tooltipEl.classList.contains("visible")) return;
  const pad = 14;
  const rect = tooltipEl.getBoundingClientRect();
  let x = event.clientX + pad;
  let y = event.clientY + pad;

  if (x + rect.width > window.innerWidth - 10) {
    x = event.clientX - rect.width - pad;
  }
  if (y + rect.height > window.innerHeight - 10) {
    y = event.clientY - rect.height - pad;
  }

  tooltipEl.style.left = `${Math.max(8, x)}px`;
  tooltipEl.style.top = `${Math.max(8, y)}px`;
}

function hideTooltip() {
  if (tooltipEl) tooltipEl.classList.remove("visible");
}

/* ==========================================================================
   Paper Visual Lightbox
   ========================================================================== */
const lightboxEl = document.getElementById("lightbox-overlay");

function openItemLightbox(itemId) {
  const item = PROFILE_DATA.items.find((i) => i.id === itemId);
  if (!item || !lightboxEl) return;
  lightboxEl.querySelector("#lightbox-img").src = item.capsuleUrl;
  lightboxEl.querySelector("#lightbox-title").textContent = item.title;
  lightboxEl.querySelector("#lightbox-caption").textContent = `${item.subtitle} — ${item.paperMeta.tldr}`;
  lightboxEl.hidden = false;
}

function closeLightbox() {
  if (lightboxEl) lightboxEl.hidden = true;
}

/* ==========================================================================
   Global Event Delegation
   ========================================================================== */
document.addEventListener("mouseover", (e) => {
  const target = e.target.closest("[data-tip-title]");
  if (target) showTooltip(target, e);
});

document.addEventListener("mousemove", (e) => {
  if (tooltipEl?.classList.contains("visible")) {
    positionTooltip(e);
  }
});

document.addEventListener("mouseout", (e) => {
  const target = e.target.closest("[data-tip-title]");
  if (target && !target.contains(e.relatedTarget)) {
    hideTooltip();
  }
});

document.addEventListener("click", (e) => {
  hideTooltip();

  // Online status expand toggle
  if (e.target.closest("#btn-toggle-status")) {
    state.statusExpanded = !state.statusExpanded;
    const block = document.getElementById("sidebar-status-block");
    if (block) block.classList.toggle("expanded", state.statusExpanded);
    return;
  }

  // Copy button (BibTeX, Install command)
  const copyBtn = e.target.closest("[data-copy]");
  if (copyBtn) {
    const text = copyBtn.getAttribute("data-copy");
    const title = copyBtn.getAttribute("data-copy-title") || "Copied to Clipboard";
    const sub = copyBtn.getAttribute("data-copy-sub") || "";
    copyToClipboard(text, title, sub);
    return;
  }

  // Paper visual lightbox open
  const shotCard = e.target.closest("[data-lightbox-item]");
  if (shotCard) {
    openItemLightbox(shotCard.getAttribute("data-lightbox-item"));
    return;
  }

  // Lightbox close
  if (e.target.closest("#lightbox-close") || e.target === lightboxEl) {
    closeLightbox();
  }
});

// Live search in Publications Library (preserve input focus)
document.addEventListener("input", (e) => {
  if (e.target.id === "games-search-input") {
    state.gamesSearch = e.target.value;
    const cursorPos = e.target.selectionStart;
    renderApp({ preserveScroll: true });
    const nextInput = document.getElementById("games-search-input");
    if (nextInput) {
      nextInput.focus();
      nextInput.setSelectionRange(cursorPos, cursorPos);
    }
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});

async function hydrateLiveMetrics() {
  try {
    const resp = await fetch(`./data/metrics.json?t=${Date.now()}`, { cache: "no-store" });
    if (!resp.ok) return;
    const metricsJson = await resp.json();
    applyLiveMetrics(PROFILE_DATA, metricsJson);
    renderApp({ preserveScroll: true });
  } catch {
    // Fallback cleanly to bundled defaults in PROFILE_DATA
  }
}

window.addEventListener("hashchange", () => renderApp());
window.addEventListener("DOMContentLoaded", () => {
  const toastIcon = document.querySelector("#achievement-toast .achievement_toast_icon");
  if (toastIcon) toastIcon.innerHTML = ICONS.trophy;
  renderApp();
  hydrateLiveMetrics();
});
