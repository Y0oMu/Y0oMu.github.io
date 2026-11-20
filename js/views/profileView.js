import { escapeHtml, formatAuthorsHtml, tooltipAttrs } from "../utils.js";

export function renderProfileView(profile, state) {
  const { identity, featuredShowcases, recentActivity, sidebar } = profile;
  const recentItems = recentActivity.itemIds
    .map((id) => profile.items.find((item) => item.id === id))
    .filter(Boolean);
  const sidebarBadges = profile.badges.filter((b) => b.featuredInSidebar).slice(0, 4);

  return `
    <!-- Profile Header Banner -->
    <section class="profile_header_bg">
      <div class="profile_header_bg_texture">
        <div class="profile_header">
          <!-- Clean Frameless Avatar -->
          <div class="profile_avatar_wrap">
            <div class="profile_avatar_inner">
              <img
                class="profile_avatar_img"
                src="${escapeHtml(identity.avatarUrl)}"
                alt="${escapeHtml(identity.name)}"
              />
            </div>
          </div>

          <!-- Center Persona Info -->
          <div class="profile_header_centered_persona">
            <div class="persona_name_row">
              <h1 class="persona_name">${escapeHtml(identity.name)}</h1>
            </div>

            <div class="header_real_name">
              <img src="${escapeHtml(identity.flagUrl)}" alt="CN" />
              <span>${escapeHtml(identity.location)}</span>
            </div>

            <div class="profile_summary">
              <div style="color:#d6dde6; margin-bottom:10px;">${escapeHtml(identity.summary)}</div>
              <div style="display:flex; flex-wrap:wrap; gap:8px;">
                <a
                  href="${escapeHtml(identity.scholarUrl)}"
                  target="_blank"
                  rel="noopener"
                  class="quick_pill primary_pill"
                >
                  Google Scholar ↗
                </a>
                <a href="#/games" class="quick_pill">
                  All ${sidebar.gamesTotal} Papers
                </a>
              </div>
            </div>
          </div>

          <!-- Right Header: h-index Ring + Featured Award Badge -->
          <div class="profile_header_badgeinfo">
            <div class="persona_level_row">
              <a
                href="#/screenshots"
                class="persona_level_link"
                ${tooltipAttrs({
                  title: `h-index ${identity.metrics.hIndex}`,
                  sub: `${identity.metrics.citationsAll} Citations · i10-index ${identity.metrics.i10Index}`,
                  desc: `Synced ${identity.metrics.updatedAt} via ${identity.metrics.source}.`,
                })}
              >
                <span class="friendPlayerLevel">${identity.level}</span>
                <span class="persona_level_label">h-index</span>
              </a>
              <span style="font-size:12px; color:#8f98a0; margin-left:auto;">
                ${identity.metrics.citationsAll} citations
              </span>
            </div>

            <a
              href="#/item/chi26-vtuber"
              class="profile_header_badge"
              ${tooltipAttrs({
                title: identity.featuredBadge.title,
                sub: identity.featuredBadge.subtitle,
                desc: "My Favorite Streamer is an LLM (CHI 2026)",
                img: identity.featuredBadge.iconUrl,
              })}
            >
              <img
                class="profile_header_badge_icon"
                src="${escapeHtml(identity.featuredBadge.iconUrl)}"
                alt="${escapeHtml(identity.featuredBadge.title)}"
              />
              <div class="profile_header_badge_meta">
                <div class="profile_header_badge_title">
                  ${escapeHtml(identity.featuredBadge.title)}
                </div>
                <div class="profile_header_badge_xp">
                  ${escapeHtml(identity.featuredBadge.subtitle)}
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Main 2-Column Content (652px Left + 288px Right) -->
    <main class="profile_content">
      <div class="profile_columns">
        <!-- LEFT COLUMN -->
        <div class="profile_leftcol">
          <!-- 1. Featured Publications Showcase (Both Flagship Works) -->
          <section class="profile_customization favoritegame_showcase">
            <div class="profile_customization_header">
              <span>Featured Publications</span>
              <a
                href="#/games?tab=first"
                class="profile_customization_header_right"
                style="font-size:12px; color:#8f98a0;"
              >
                First / Co-First ›
              </a>
            </div>

            <div class="profile_customization_block" style="display:flex; flex-direction:column; gap:12px;">
              ${featuredShowcases
                .map((showcase) => {
                  const item = profile.items.find((i) => i.id === showcase.id);
                  return item ? renderFeaturedPaperBlock(item, showcase) : "";
                })
                .join("")}
            </div>
          </section>

          <!-- 2. Recent Publications -->
          <section class="profile_customization">
            <div class="profile_customization_header">
              <span>Recent Publications</span>
              <span class="profile_customization_header_right">
                ${profile.items.length} Papers · ${identity.metrics.citationsAll} Citations
              </span>
            </div>

            <div class="recent_games_list">
              ${recentItems.map((item) => renderRecentPaperCard(item)).join("")}
            </div>

            <div class="recent_games_footer">
              <span>View</span>
              <a href="#/games">All ${sidebar.gamesTotal} Publications</a>
              <span>|</span>
              <a href="#/games?tab=first">First / Co-First</a>
              <span>|</span>
              <a href="#/wishlist">Research Agenda</a>
            </div>
          </section>
        </div>

        <!-- RIGHT SIDEBAR -->
        <aside class="profile_rightcol">
          <div class="sidebar_status_block ${state.statusExpanded ? "expanded" : ""}" id="sidebar-status-block">
            <div
              class="sidebar_online_status"
              id="btn-toggle-status"
              ${tooltipAttrs({
                title: identity.onlineStatus.label,
                desc: identity.onlineStatus.detail,
              })}
            >
              <span>${escapeHtml(identity.onlineStatus.label)}</span>
            </div>
            <div class="sidebar_status_sub">
              ${escapeHtml(identity.onlineStatus.detail)}
            </div>
          </div>

          <div class="sidebar_badges_section">
            <a href="#/badges" class="profile_count_link">
              <span class="count_link_label">Honors</span>
              <span class="profile_count_link_total">${sidebar.badgesTotal}</span>
            </a>

            <div class="sidebar_badges_grid">
              ${sidebarBadges
                .map(
                  (badge) => `
                    <a
                      href="#/badges"
                      class="sidebar_badge_item"
                      ${tooltipAttrs({
                        title: badge.title,
                        sub: `${badge.category} · ${badge.unlockedDate}`,
                        desc: badge.desc,
                        img: badge.iconUrl,
                      })}
                    >
                      <img src="${escapeHtml(badge.iconUrl)}" alt="${escapeHtml(badge.title)}" />
                    </a>
                  `
                )
                .join("")}
            </div>
          </div>

          <nav class="sidebar_item_links" aria-label="Profile Sections">
            <a href="#/games" class="profile_count_link">
              <span class="count_link_label">Publications</span>
              <span class="profile_count_link_total">${sidebar.gamesTotal}</span>
            </a>

            <a href="#/screenshots" class="profile_count_link">
              <span class="count_link_label">Citations</span>
              <span class="profile_count_link_total">${sidebar.citationsTotal}</span>
            </a>
          </nav>
        </aside>
      </div>
    </main>
  `;
}

function renderFeaturedPaperBlock(item, showcase) {
  const meta = item.paperMeta;
  return `
    <div class="showcase_content_bg">
      <div class="favoritegame_top" style="margin-bottom:16px;">
        <a href="#/item/${item.id}" class="favorite_capsule_link paper_art_thumb">
          <img
            src="${escapeHtml(item.capsuleUrl)}"
            alt="${escapeHtml(item.title)}"
          />
        </a>
        <div style="min-width:0; flex:1;">
          <a
            href="#/item/${item.id}"
            class="favorite_title_link"
            style="font-size:16.5px; line-height:1.36; padding-top:0;"
          >
            ${escapeHtml(item.title)}
          </a>
          <div style="font-size:12px; color:#8f98a0; margin-top:5px; line-height:1.48;">
            ${formatAuthorsHtml(meta.authors, 118)}
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:7px;">
            <span class="steam_tag">${escapeHtml(item.venueShort)}</span>
            ${
              item.id === "chi26-vtuber"
                ? `<span class="steam_tag gold">Honourable Mention</span>`
                : ""
            }
            ${
              item.authorRole
                ? `<span class="steam_tag gold">${escapeHtml(item.authorRole)}</span>`
                : ""
            }
          </div>
        </div>
      </div>

      <div class="showcase_stats_row" style="gap:46px; padding-bottom:12px;">
        ${showcase.stats
          .map(
            (stat) => `
              <div class="showcase_stat">
                <div class="showcase_stat_value" style="font-size:30px;">${escapeHtml(stat.value)}</div>
                <div class="showcase_stat_label">${escapeHtml(stat.label)}</div>
              </div>
            `
          )
          .join("")}
      </div>

      <div class="showcase_clean_footer">
        <span style="font-size:12px; color:#8f98a0;">
          ${escapeHtml(meta.tldr)}
        </span>
        <div style="display:flex; align-items:center; gap:7px; flex-shrink:0;">
          <a
            href="${escapeHtml(meta.pdfUrl)}"
            target="_blank"
            rel="noopener"
            class="quick_pill primary_pill"
          >
            PDF ↗
          </a>
          <button
            type="button"
            class="quick_pill"
            data-copy="${escapeHtml(meta.bibtex)}"
            data-copy-title="BibTeX Copied"
            data-copy-sub="${escapeHtml(item.venueShort)}"
          >
            BibTeX
          </button>
        </div>
      </div>
    </div>
  `;
}

function renderRecentPaperCard(item) {
  const meta = item.paperMeta;
  return `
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
              ${formatAuthorsHtml(meta.authors, 88)}
            </div>
            ${
              item.coFirst
                ? `<div style="margin-top:6px;"><span class="steam_tag gold">Co-First Author</span></div>`
                : ""
            }
          </div>
        </div>
        <div class="recent_game_meta">
          <div style="color:#dce3ec;">${escapeHtml(item.metricPrimary)}</div>
          <div>${escapeHtml(item.metricSecondary)}</div>
          <div style="margin-top:8px; display:flex; justify-content:flex-end; gap:6px;">
            ${
              meta.pdfUrl
                ? `<a href="${escapeHtml(meta.pdfUrl)}" target="_blank" rel="noopener" class="quick_pill">PDF ↗</a>`
                : ""
            }
            <button
              type="button"
              class="quick_pill"
              data-copy="${escapeHtml(meta.bibtex)}"
              data-copy-title="BibTeX Copied"
              data-copy-sub="${escapeHtml(item.venueShort)}"
            >
              BibTeX
            </button>
          </div>
        </div>
      </div>
    </article>
  `;
}
