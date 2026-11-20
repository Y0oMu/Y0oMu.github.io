import { escapeHtml, formatAuthorsHtml } from "../utils.js";

function renderMiniHeader(profile, crumbLabel) {
  const { identity } = profile;
  return `
    <section class="subpage_mini_header">
      <div class="subpage_mini_left">
        <a href="#/" class="subpage_mini_avatar_wrap" aria-label="Back to profile">
          <img class="subpage_mini_avatar" src="${escapeHtml(identity.avatarUrl)}" alt="${escapeHtml(identity.name)}" />
        </a>
        <div class="subpage_breadcrumb">
          <a href="#/">${escapeHtml(identity.name)}</a>
          <span class="subpage_breadcrumb_sep">»</span>
          <span>${escapeHtml(crumbLabel)}</span>
        </div>
      </div>
      <a href="#/" class="subpage_back_btn">← Back to Profile</a>
    </section>
  `;
}

/**
 * 1. Clean Paper Detail Page (#/item/:id)
 */
export function renderItemDetailView(profile, itemId) {
  const item = profile.items.find((x) => x.id === itemId) || profile.items[0];
  const meta = item.paperMeta;

  return `
    ${renderMiniHeader(profile, item.venueShort)}
    <main class="profile_content">
      <div class="subpage_section">
        <article class="detail_hero_card">
          <div class="profile_customization_header">
            <span>Publication</span>
            <span class="profile_customization_header_right">${escapeHtml(item.metricPrimary)}</span>
          </div>

          <div class="detail_hero_body">
            <div class="detail_capsule_large paper_art_thumb" data-lightbox-item="${escapeHtml(item.id)}" style="cursor:pointer;" title="Click to enlarge figure">
              <img src="${escapeHtml(item.capsuleUrl)}" alt="${escapeHtml(item.title)}" />
            </div>
            <div class="detail_hero_info">
              <h1 class="detail_title">${escapeHtml(item.title)}</h1>
              <div class="detail_subtitle">${escapeHtml(item.subtitle)}</div>
              <div class="detail_tags">
                ${(item.tags || [])
                  .map(
                    (tag) =>
                      `<span class="steam_tag ${
                        tag === "First Author" || tag === "Co-First" || tag === "Honourable Mention" ? "gold" : ""
                      }">${escapeHtml(tag)}</span>`
                  )
                  .join("")}
              </div>

              <div class="detail_actions">
                ${
                  meta.pdfUrl
                    ? `<a href="${escapeHtml(meta.pdfUrl)}" target="_blank" rel="noopener" class="steam_btn primary">
                        Read PDF ↗
                      </a>`
                    : ""
                }
                <button
                  type="button"
                  class="steam_btn ${meta.pdfUrl ? "" : "primary"}"
                  data-copy="${escapeHtml(meta.bibtex)}"
                  data-copy-title="BibTeX Copied"
                  data-copy-sub="${escapeHtml(item.venueShort)}"
                >
                  Copy BibTeX
                </button>
                ${
                  meta.projectUrl
                    ? `<a href="${escapeHtml(meta.projectUrl)}" target="_blank" rel="noopener" class="steam_btn">
                        Project / Dataset ↗
                      </a>`
                    : ""
                }
                ${
                  meta.codeUrl
                    ? `<a href="${escapeHtml(meta.codeUrl)}" target="_blank" rel="noopener" class="steam_btn">
                        GitHub Code ↗
                      </a>`
                    : ""
                }
                ${
                  meta.externalUrl
                    ? `<a href="${escapeHtml(meta.externalUrl)}" target="_blank" rel="noopener" class="steam_btn">
                        Proceedings / DOI ↗
                      </a>`
                    : ""
                }
                ${
                  meta.scholarUrl
                    ? `<a href="${escapeHtml(meta.scholarUrl)}" target="_blank" rel="noopener" class="steam_btn">
                        Google Scholar ↗
                      </a>`
                    : ""
                }
              </div>

              <div class="paper_meta_box">
                <div class="paper_authors">
                  <strong>Authors:</strong> ${formatAuthorsHtml(meta.authors)}
                  ${
                    meta.equalNote
                      ? `<span style="color:#8f98a0; font-size:11.5px; margin-left:8px;">(${escapeHtml(meta.equalNote)})</span>`
                      : ""
                  }
                </div>
                <div class="paper_tldr">
                  <strong>TL;DR:</strong> ${escapeHtml(meta.tldr)}
                </div>
                <p class="paper_abstract">${escapeHtml(meta.abstract)}</p>
                <pre class="bibtex_block">${escapeHtml(meta.bibtex)}</pre>
              </div>
            </div>
          </div>
        </article>

        <div style="display:flex; justify-content:space-between; align-items:center; padding:4px 2px;">
          <a href="#/games" class="steam_btn">← All ${profile.items.length} Publications</a>
          <a href="#/" class="steam_btn">Profile Home</a>
        </div>
      </div>
    </main>
  `;
}

/**
 * 2. Full Publications Library (#/games?tab=all|first|2026|2025|hci)
 */
export function renderGamesView(profile, query, state) {
  const tab = query.get("tab") || "all";
  const search = (state.gamesSearch || "").trim().toLowerCase();

  let list = profile.items.slice();
  if (tab === "first") list = list.filter((i) => i.firstAuthor);
  if (tab === "2026") list = list.filter((i) => i.year === 2026);
  if (tab === "2025") list = list.filter((i) => i.year === 2025);
  if (tab === "hci") list = list.filter((i) => i.topic === "hci");

  if (search) {
    list = list.filter(
      (i) =>
        i.title.toLowerCase().includes(search) ||
        (i.subtitle || "").toLowerCase().includes(search) ||
        (i.paperMeta?.authors || "").toLowerCase().includes(search) ||
        (i.tags || []).some((t) => t.toLowerCase().includes(search))
    );
  }

  return `
    ${renderMiniHeader(profile, `Publications (${profile.items.length})`)}
    <main class="profile_content">
      <div class="subpage_section">
        <div class="steam_tabs_bar">
          <div class="steam_tabs">
            <a href="#/games?tab=all" class="steam_tab_btn ${tab === "all" ? "active" : ""}">All (${profile.items.length})</a>
            <a href="#/games?tab=first" class="steam_tab_btn ${tab === "first" ? "active" : ""}">First / Co-First (${profile.items.filter((i) => i.firstAuthor || i.coFirst).length})</a>
            <a href="#/games?tab=2026" class="steam_tab_btn ${tab === "2026" ? "active" : ""}">2026</a>
            <a href="#/games?tab=2025" class="steam_tab_btn ${tab === "2025" ? "active" : ""}">2025</a>
            <a href="#/games?tab=hci" class="steam_tab_btn ${tab === "hci" ? "active" : ""}">HCI &amp; Narrative</a>
          </div>
          <input
            type="search"
            id="games-search-input"
            class="steam_input steam_search_input"
            value="${escapeHtml(state.gamesSearch || "")}"
            placeholder="Search title, venue, author..."
          />
        </div>

        <section class="profile_customization">
          <div class="profile_customization_header">
            <span>Publications</span>
            <span class="profile_customization_header_right">
              Showing ${list.length} of ${profile.items.length}
            </span>
          </div>

          <div class="recent_games_list">
            ${
              list.length === 0
                ? `<div style="padding:20px; text-align:center; color:#8f98a0;">No matching publications found.</div>`
                : list
                    .map(
                      (item) => `
                        <article class="recent_game">
                          <div class="recent_game_top">
                            <div class="recent_game_left">
                              <a href="#/item/${item.id}" class="recent_capsule_link paper_art_thumb">
                                <img src="${escapeHtml(item.capsuleUrl)}" alt="${escapeHtml(item.title)}" />
                              </a>
                              <div style="min-width:0;">
                                <a href="#/item/${item.id}" class="recent_game_title" style="line-height:1.38;">
                                  ${escapeHtml(item.title)}
                                </a>
                                <div style="font-size:11.5px; color:#8f98a0; margin-top:5px; line-height:1.45;">
                                  ${formatAuthorsHtml(item.paperMeta.authors, 110)}
                                </div>
                                <div class="detail_tags" style="margin-top:8px; margin-bottom:0;">
                                  ${(item.tags || [])
                                    .map(
                                      (tag) =>
                                        `<span class="steam_tag ${
                                          tag === "First Author" || tag === "Co-First" || tag === "Honourable Mention" ? "gold" : ""
                                        }">${escapeHtml(tag)}</span>`
                                    )
                                    .join("")}
                                </div>
                              </div>
                            </div>
                            <div class="recent_game_meta">
                              <div style="color:#ebebeb;">${escapeHtml(item.metricPrimary)}</div>
                              <div>${escapeHtml(item.metricSecondary)}</div>
                              <div style="margin-top:8px; display:flex; justify-content:flex-end; gap:6px;">
                                ${
                                  item.paperMeta.pdfUrl
                                    ? `<a href="${escapeHtml(item.paperMeta.pdfUrl)}" target="_blank" rel="noopener" class="quick_pill">PDF ↗</a>`
                                    : ""
                                }
                                <button
                                  type="button"
                                  class="quick_pill"
                                  data-copy="${escapeHtml(item.paperMeta.bibtex)}"
                                  data-copy-title="BibTeX Copied"
                                  data-copy-sub="${escapeHtml(item.venueShort)}"
                                >
                                  BibTeX
                                </button>
                                <a href="#/item/${item.id}" class="quick_pill primary_pill">
                                  Details ›
                                </a>
                              </div>
                            </div>
                          </div>
                        </article>
                      `
                    )
                    .join("")
            }
          </div>
        </section>
      </div>
    </main>
  `;
}

/**
 * 3. Venue Badges & Honors (#/badges)
 */
export function renderBadgesView(profile) {
  return `
    ${renderMiniHeader(profile, `Honors (${profile.sidebar.badgesTotal})`)}
    <main class="profile_content">
      <div class="subpage_section">
        <section class="profile_customization">
          <div class="profile_customization_header">
            <span>Venues & Honors</span>
            <span class="profile_customization_header_right">${profile.identity.metrics.citationsAll} Citations · h-index ${profile.identity.metrics.hIndex}</span>
          </div>

          <div class="badges_list">
            ${profile.badges
              .map(
                (b) => `
                  <article class="badge_card">
                    <img class="badge_card_icon" src="${escapeHtml(b.iconUrl)}" alt="${escapeHtml(b.title)}" />
                    <div>
                      <div class="badge_card_title">${escapeHtml(b.title)}</div>
                      <div class="badge_card_sub">${escapeHtml(b.category)} · ${escapeHtml(b.unlockedDate)}</div>
                      <div class="badge_card_desc">${escapeHtml(b.desc)}</div>
                    </div>
                  </article>
                `
              )
              .join("")}
          </div>
        </section>
      </div>
    </main>
  `;
}

/**
 * 4. Citation Metrics & Paper Visual Gallery (#/screenshots)
 */
export function renderScreenshotsView(profile) {
  const m = profile.identity.metrics;
  const maxYearCites = Math.max(...m.citationsPerYear.map((x) => x.count), 1);

  return `
    ${renderMiniHeader(profile, `Citations (${m.citationsAll})`)}
    <main class="profile_content">
      <div class="subpage_section">
        <section class="profile_customization">
          <div class="profile_customization_header">
            <span>Google Scholar Metrics</span>
            <span class="profile_customization_header_right" style="font-size:12px;">
              Synced ${escapeHtml(m.updatedAt)} ·
              <a
                href="${escapeHtml(profile.identity.scholarUrl)}"
                target="_blank"
                rel="noopener"
                style="color:#66c0f4;"
              >
                Google Scholar ↗
              </a>
            </span>
          </div>

          <div class="metrics_dashboard">
            <div class="metrics_kpis">
              <div class="metric_kpi_card">
                <div class="metric_kpi_val">${m.citationsAll}</div>
                <div class="metric_kpi_lbl">Total Citations</div>
              </div>
              <div class="metric_kpi_card">
                <div class="metric_kpi_val">${m.hIndex}</div>
                <div class="metric_kpi_lbl">h-index</div>
              </div>
              <div class="metric_kpi_card">
                <div class="metric_kpi_val">${m.i10Index}</div>
                <div class="metric_kpi_lbl">i10-index</div>
              </div>
              <div class="metric_kpi_card">
                <div class="metric_kpi_val">${m.publicationsCount}</div>
                <div class="metric_kpi_lbl">Publications</div>
              </div>
            </div>

            <div class="citation_chart_box">
              <div style="font-size:12px; color:#8f98a0; margin-bottom:14px;">
                Citations per Year (2024 – 2026)
              </div>
              <div class="citation_bars">
                ${m.citationsPerYear
                  .map((row) => {
                    const pct = Math.max(6, Math.round((row.count / maxYearCites) * 100));
                    return `
                      <div class="citation_bar_col">
                        <div class="citation_bar_num">${row.count}</div>
                        <div class="citation_bar_track">
                          <div class="citation_bar_fill" style="height:${pct}%;"></div>
                        </div>
                        <div class="citation_bar_year">${row.year}</div>
                      </div>
                    `;
                  })
                  .join("")}
              </div>
            </div>
          </div>
        </section>

        <!-- Visual Gallery of All 10 Papers -->
        <section class="profile_customization">
          <div class="profile_customization_header">
            <span>Publication Visuals</span>
            <span class="profile_customization_header_right">Click any visual to inspect</span>
          </div>

          <div class="screenshots_grid">
            ${profile.items
              .map(
                (item) => `
                  <article class="screenshot_card" data-lightbox-item="${escapeHtml(item.id)}">
                    <img class="screenshot_thumb" src="${escapeHtml(item.capsuleUrl)}" alt="${escapeHtml(item.title)}" />
                    <div class="screenshot_meta">
                      <div class="screenshot_title">${escapeHtml(item.title)}</div>
                      <div class="screenshot_sub">
                        <span>${escapeHtml(item.venueShort)}</span>
                        <span>${item.citations > 0 ? `${item.citations} citations` : "Preprint"}</span>
                      </div>
                    </div>
                  </article>
                `
              )
              .join("")}
          </div>
        </section>
      </div>
    </main>
  `;
}

/**
 * 5. Research Agenda (#/wishlist)
 */
export function renderWishlistView(profile) {
  return `
    ${renderMiniHeader(profile, "Research Agenda")}
    <main class="profile_content">
      <section class="profile_customization">
        <div class="profile_customization_header">
          <span>Ongoing Research Directions</span>
          <span class="profile_customization_header_right">${profile.wishlist.length} tracks</span>
        </div>
        <div style="padding:12px; display:flex; flex-direction:column; gap:10px;">
          ${profile.wishlist
            .map(
              (w) => `
                <article class="wishlist_row">
                  <div style="display:flex; align-items:flex-start; gap:12px;">
                    <div class="wishlist_rank">${escapeHtml(w.priority)}</div>
                    <div>
                      <div style="font-size:15px; color:#ffffff; margin-bottom:4px;">${escapeHtml(w.title)}</div>
                      <div style="font-size:12px; color:#9b9b9b; line-height:1.5;">${escapeHtml(w.note)}</div>
                    </div>
                  </div>
                  <div style="text-align:right; flex-shrink:0;">
                    <span class="steam_tag">${escapeHtml(w.tag)}</span>
                    <div style="font-size:11px; color:#8f98a0; margin-top:6px;">${escapeHtml(w.status)}</div>
                  </div>
                </article>
              `
            )
            .join("")}
        </div>
      </section>
    </main>
  `;
}

/**
 * 8. About & Academic Profile (#/about)
 */
export function renderAboutView(profile) {
  const { identity } = profile;
  const m = identity.metrics;
  return `
    ${renderMiniHeader(profile, "About")}
    <main class="profile_content">
      <div class="subpage_section">
        <section class="profile_customization">
          <div class="profile_customization_header">
            <span>Academic Biography</span>
            <span class="profile_customization_header_right">${escapeHtml(identity.affiliation)}</span>
          </div>
          <div style="padding:18px; display:flex; flex-direction:column; gap:14px;">
            <div>
              <div style="font-size:22px; font-weight:300; color:#ffffff;">
                ${escapeHtml(identity.name)}
              </div>
              <div style="font-size:13px; color:#66c0f4; margin-top:4px;">
                ${escapeHtml(identity.affiliation)} · Verified @${escapeHtml(identity.verifiedEmailDomain)}
              </div>
            </div>

            <div class="detail_tags" style="margin-bottom:0;">
              ${identity.interests.map((tag) => `<span class="steam_tag">${escapeHtml(tag)}</span>`).join("")}
              <span class="steam_tag gold">CHI 2026 Honourable Mention</span>
              <span class="steam_tag gold">ICLR 2025 First Author (658 Citations)</span>
            </div>

            <p style="margin:0; font-size:13px; color:#c4c4c4; line-height:1.7;">
              Researcher at Westlake University working on Large Language Models, Human-AI Interaction, and Social Computing. Published ${m.publicationsCount} papers across ICLR, CHI (Honourable Mention Award), NeurIPS, CVPR, KDD, ACL, EMNLP, and NAACL, with ${m.citationsAll} total citations (h-index ${m.hIndex}, i10-index ${m.i10Index}).
            </p>

            <div class="detail_actions">
              <a href="${escapeHtml(identity.scholarUrl)}" target="_blank" rel="noopener" class="steam_btn primary">
                Google Scholar ↗
              </a>
              <a href="#/games" class="steam_btn">
                All ${m.publicationsCount} Publications ›
              </a>
              <a href="#/screenshots" class="steam_btn">
                Citation Metrics ›
              </a>
            </div>
          </div>
        </section>
      </div>
    </main>
  `;
}
