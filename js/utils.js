/**
 * Shared Helpers, SVG Icons, Bespoke Steam-Academic Capsules/Badges & Toast
 */

export function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function tooltipAttrs({ title, sub = "", desc = "", img = "" }) {
  return `data-tip-title="${escapeHtml(title)}" data-tip-sub="${escapeHtml(sub)}" data-tip-desc="${escapeHtml(desc)}" data-tip-img="${escapeHtml(img)}"`;
}

/**
 * Highlight "Jiayi Ye" (including optional "*" co-first marker) cleanly inside author lists
 */
export function formatAuthorsHtml(authorsStr = "", maxChars = 0) {
  let display = authorsStr;
  if (maxChars > 0 && display.length > maxChars) {
    const idx = display.indexOf("Jiayi Ye");
    if (idx > maxChars - 18) {
      const end = display[idx + 8] === "*" ? idx + 9 : idx + 8;
      display = display.slice(0, end) + ", et al.";
    } else {
      display = display.slice(0, maxChars).replace(/,\s*[^,]*$/, "") + ", et al.";
    }
  }
  return escapeHtml(display).replace(
    /Jiayi Ye\*?/g,
    (match) => `<strong class="author_self">${match}</strong>`
  );
}

/**
 * Generate crisp dark-glass Steam Capsule (184x69) SVG as data URI
 */
export function makePaperCapsuleSvg({ venueShort, codeName, accent = "#66c0f4", accent2 = "#28408a", badge = "" }) {
  const safeVenue = escapeHtml(venueShort);
  const safeCode = escapeHtml(codeName);
  const safeBadge = escapeHtml(badge);

  // Dynamically compute non-overlapping pill widths
  const leftW = Math.min(205, Math.max(88, Math.round(venueShort.length * 7.8 + 20)));
  const rightX = 20 + leftW + 8;
  const maxRightW = 352 - rightX;
  const showRightBadge = Boolean(safeBadge) && maxRightW >= 68;
  const rightW = showRightBadge ? Math.min(maxRightW, Math.max(76, Math.round(badge.length * 7.2 + 18))) : 0;
  const rightFontSize = showRightBadge && badge.length * 7.2 + 18 > rightW ? 10 : 11;
  const codeFontSize = codeName.length > 14 ? 24 : codeName.length > 10 ? 27 : 30;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="368" height="138" viewBox="0 0 368 138">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#0b1124"/>
        <stop offset="55%" stop-color="${accent2}" stop-opacity="0.72"/>
        <stop offset="100%" stop-color="#090d1b"/>
      </linearGradient>
      <radialGradient id="glow" cx="85%" cy="18%" r="65%">
        <stop offset="0%" stop-color="${accent}" stop-opacity="0.38"/>
        <stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="368" height="138" fill="url(#bg)"/>
    <rect width="368" height="138" fill="url(#glow)"/>
    <g stroke="${accent}" stroke-opacity="0.14" stroke-width="1">
      <line x1="0" y1="34" x2="368" y2="34"/>
      <line x1="0" y1="69" x2="368" y2="69"/>
      <line x1="0" y1="104" x2="368" y2="104"/>
      <line x1="92" y1="0" x2="92" y2="138"/>
      <line x1="184" y1="0" x2="184" y2="138"/>
      <line x1="276" y1="0" x2="276" y2="138"/>
    </g>
    <polygon points="315,0 368,0 368,62" fill="${accent}" fill-opacity="0.18"/>
    <rect x="0" y="0" width="5" height="138" fill="${accent}"/>
    <rect x="20" y="18" width="${leftW}" height="24" rx="3" fill="rgba(8,12,26,0.78)" stroke="${accent}" stroke-opacity="0.55" stroke-width="1"/>
    <text x="${20 + leftW / 2}" y="34" text-anchor="middle" fill="${accent}" font-family="Inter, -apple-system, sans-serif" font-size="11.5" font-weight="600" letter-spacing="0.4">${safeVenue}</text>
    ${
      showRightBadge
        ? `<rect x="${rightX}" y="18" width="${rightW}" height="24" rx="3" fill="rgba(230,184,76,0.16)" stroke="#e6b84c" stroke-opacity="0.7" stroke-width="1"/>
           <text x="${rightX + rightW / 2}" y="34" text-anchor="middle" fill="#f3cd6a" font-family="Inter, -apple-system, sans-serif" font-size="${rightFontSize}" font-weight="600">${safeBadge}</text>`
        : ""
    }
    <text x="20" y="88" fill="#ffffff" font-family="Inter, -apple-system, sans-serif" font-size="${codeFontSize}" font-weight="600" letter-spacing="0.3">${safeCode}</text>
    <rect x="20" y="106" width="84" height="3" rx="1.5" fill="${accent}" fill-opacity="0.75"/>
    <rect x="110" y="106" width="24" height="3" rx="1.5" fill="${accent}" fill-opacity="0.3"/>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

/**
 * Generate crisp metallic-glass Steam Venue Badge (54x54 / 64x64) SVG
 */
export function makeVenueBadgeSvg({ label, sub = "", accent = "#66c0f4", gold = false }) {
  const stroke = gold ? "#e6b84c" : accent;
  const bgTop = gold ? "#2b2210" : "#141f3f";
  const bgBot = gold ? "#141008" : "#0a0f22";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="108" height="108" viewBox="0 0 108 108">
    <defs>
      <linearGradient id="b" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bgTop}"/>
        <stop offset="100%" stop-color="${bgBot}"/>
      </linearGradient>
    </defs>
    <polygon points="54,6 98,26 98,82 54,102 10,82 10,26" fill="url(#b)" stroke="${stroke}" stroke-width="3"/>
    <polygon points="54,14 90,30 90,78 54,94 18,78 18,30" fill="none" stroke="${stroke}" stroke-opacity="0.28" stroke-width="1.5"/>
    <text x="54" y="${sub ? "54" : "60"}" text-anchor="middle" fill="#ffffff" font-family="Inter, -apple-system, sans-serif" font-size="${label.length > 5 ? "16" : "20"}" font-weight="700" letter-spacing="0.5">${escapeHtml(label)}</text>
    ${
      sub
        ? `<text x="54" y="74" text-anchor="middle" fill="${stroke}" font-family="Inter, -apple-system, sans-serif" font-size="12" font-weight="600">${escapeHtml(sub)}</text>`
        : ""
    }
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

/**
 * Generate crisp 32x32 Steam Achievement Mini-Icon SVG
 */
export function makeMiniAchSvg({ symbol, accent = "#66c0f4", gold = false }) {
  const border = gold ? "#e6b84c" : accent;
  const bg = gold ? "#241b0b" : "#111a36";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
    <rect width="64" height="64" rx="4" fill="${bg}"/>
    <rect x="2" y="2" width="60" height="60" rx="3" fill="none" stroke="${border}" stroke-opacity="0.65" stroke-width="2"/>
    <text x="32" y="39" text-anchor="middle" fill="${gold ? "#f6d375" : "#e8f4ff"}" font-family="Inter, -apple-system, sans-serif" font-size="${symbol.length >= 4 ? "12" : symbol.length === 3 ? "15" : "18"}" font-weight="700">${escapeHtml(symbol)}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export const ICONS = {
  steamLogo: `
    <svg class="header_logo_mark" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="#dcdedf"/>
      <path d="M32 6C17.64 6 6 17.64 6 32c0 1.47.12 2.91.36 4.31l13.94 5.76a7.78 7.78 0 0 1 4.46-1.4c.19 0 .38.01.56.02l6.23-9.03v-.13c0-5.8 4.72-10.52 10.52-10.52 5.8 0 10.52 4.72 10.52 10.52 0 5.8-4.72 10.52-10.52 10.52h-.24l-8.89 6.34c0 .15.01.3.01.46 0 4.35-3.54 7.89-7.89 7.89-3.83 0-7.03-2.74-7.74-6.37L7.33 46.25C11.96 54.45 21.25 60 32 60c14.36 0 26-11.64 26-26S46.36 6 32 6z" fill="#171d25"/>
      <circle cx="42.07" cy="31.53" r="6.7" fill="#dcdedf"/>
      <circle cx="42.07" cy="31.53" r="4.1" fill="#171d25"/>
      <circle cx="25.06" cy="48.85" r="4.9" fill="#dcdedf"/>
    </svg>
  `,
  ribbon: `
    <svg class="ach_ribbon_icon" viewBox="0 0 24 28" fill="none" aria-hidden="true">
      <circle cx="12" cy="10" r="7.5" stroke="currentColor" stroke-width="1.8"/>
      <circle cx="12" cy="10" r="4" fill="currentColor" opacity="0.45"/>
      <path d="M8.5 16.5L7 26l5-2.8L17 26l-1.5-9.5" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
    </svg>
  `,
  thumbsUp: `
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M2 21h4V9H2v12zm20-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L13.17 1 6.59 7.59C6.22 7.95 6 8.45 6 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z"/>
    </svg>
  `,
  caretDown: `
    <svg width="11" height="11" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
      <path d="M2.5 4.2L6 8l3.5-3.8H2.5z"/>
    </svg>
  `,
  download: `
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
      <path d="M12 3v12m0 0l-5-5m5 5l5-5M4 20h16"/>
    </svg>
  `,
  trophy: `
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
      <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4z"/>
      <path d="M7 6H4a2 2 0 0 0 0 4h3M17 6h3a2 2 0 0 1 0 4h-3"/>
    </svg>
  `,
};

let toastTimer = null;

export function showAchievementToast(title, subtitle = "") {
  const toast = document.getElementById("achievement-toast");
  if (!toast) return;
  toast.querySelector(".achievement_toast_title").textContent = title;
  toast.querySelector(".achievement_toast_sub").textContent = subtitle;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2800);
}

export async function copyToClipboard(text, toastTitle, toastSub) {
  try {
    await navigator.clipboard.writeText(text);
    showAchievementToast(toastTitle, toastSub);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    showAchievementToast(toastTitle, toastSub);
  }
}

export function renderSegmentedBar(unlocked, total) {
  const locked = Math.max(0, total - unlocked);
  const cols = locked > 0 ? `minmax(1px, ${unlocked}fr) ${locked}fr` : `1fr`;
  return `
    <div class="achievement_segmented_bar" style="grid-template-columns: ${cols};" role="progressbar" aria-valuenow="${unlocked}" aria-valuemin="0" aria-valuemax="${total}">
      <div class="segment_base"></div>
      ${locked > 0 ? `<div class="segment_locked"></div>` : ""}
    </div>
  `;
}
