const SLOT_META = [
  { type: "TEMPS RÉEL", icon: "◆" },
  { type: "APPLICATIF", icon: "◆" },
  { type: "WEB & UI", icon: "◆" },
  { type: "INGÉNIERIE", icon: "◆" },
];

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function renderFilters(container, categories, activeCategory) {
  container.innerHTML = categories
    .map((cat) => {
      const activeClass = cat.id === activeCategory ? "is-active" : "";
      return `
        <button
          type="button"
          class="filter-btn ${activeClass}"
          data-filter="${escapeHtml(cat.id)}"
          aria-pressed="${cat.id === activeCategory}"
        >
          ${escapeHtml(cat.label)}
        </button>
      `;
    })
    .join("");
}

/* 02. PROJETS */
export function renderProjects(container, projects, activeCategory) {
  const filtered =
    activeCategory === "all"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  if (filtered.length === 0) {
    container.innerHTML = `<p class="empty-state">Aucun projet dans cette catégorie.</p>`;
    return;
  }

  container.innerHTML = filtered
    .map((project) => {
      const coverMarkup = project.media?.cover
        ? `<img src="${escapeHtml(project.media.cover)}" alt="Aperçu de ${escapeHtml(project.title)}" loading="lazy" />`
        : `
          <div class="card-cover-fallback" aria-hidden="true">
            <span class="cover-code">${escapeHtml(project.code)}</span>
            <span class="cover-cat">PROJET // ${escapeHtml(project.categoryLabel)}</span>
          </div>
        `;

      const tagsMarkup = project.techStack
        .slice(0, 4)
        .map((tech) => `<li class="tech-tag">${escapeHtml(tech)}</li>`)
        .join("");

      return `
        <article class="project-card" data-project-id="${escapeHtml(project.id)}">
          <div class="card-media">
            ${coverMarkup}
            <span class="card-badge">${escapeHtml(project.categoryLabel)}</span>
            <span class="card-year">${escapeHtml(project.year)}</span>
            <span class="request-stamp" aria-hidden="true">RÉALISÉ</span>
          </div>
          <div class="card-body">
            <p class="card-role">RÔLE · ${escapeHtml(project.role)}</p>
            <h3 class="card-title">${escapeHtml(project.title)}</h3>
            <p class="card-desc">${escapeHtml(project.shortDesc)}</p>
            <ul class="tag-list">${tagsMarkup}</ul>
            <button type="button" class="card-inspect-btn" data-open-project="${escapeHtml(project.id)}">
              VOIR LA FICHE TECHNIQUE →
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

/* Modale Projet — Fiche technique détaillée */
export function renderProjectModal(container, project) {
  const highlightsMarkup = project.highlights
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("");

  const stackMarkup = project.techStack
    .map((tech) => `<li class="tech-tag tech-tag--dark">${escapeHtml(tech)}</li>`)
    .join("");

  const linksMarkup = [
    project.links?.github
      ? `<a class="action-btn action-btn--primary" href="${escapeHtml(project.links.github)}" target="_blank" rel="noopener noreferrer">CODE GITHUB</a>`
      : "",
    project.links?.demo
      ? `<a class="action-btn action-btn--ghost" href="${escapeHtml(project.links.demo)}" target="_blank" rel="noopener noreferrer">VOIR LA DÉMO</a>`
      : "",
  ]
    .filter(Boolean)
    .join("");

  const mediaMarkup = project.media?.cover
    ? `<div class="modal-media"><img src="${escapeHtml(project.media.cover)}" alt="Capture de ${escapeHtml(project.title)}" /></div>`
    : "";

  container.innerHTML = `
    <header class="modal-header modal-header--calling">
      <div>
        <div class="calling-top-row">
          <svg class="calling-emblem" viewBox="0 0 64 64" aria-hidden="true">
            <polygon points="32,4 60,32 32,60 4,32" fill="#0d0d10" stroke="#ffffff" stroke-width="3.5" />
            <polygon points="32,16 48,32 32,48 16,32" fill="#ffffff" />
          </svg>
          <span class="modal-kicker">FICHE PROJET // ${escapeHtml(project.code)} · ${escapeHtml(project.year)}</span>
        </div>
        <h3 class="modal-title" id="modal-title">${escapeHtml(project.title)}</h3>
        <p class="modal-role">RÔLE : ${escapeHtml(project.role)}</p>
      </div>
      <button type="button" class="modal-close" data-close-modal aria-label="Fermer la fiche">
        ✕ ESC
      </button>
    </header>

    <div class="modal-body">
      ${mediaMarkup}
      <p class="modal-desc">${escapeHtml(project.longDesc)}</p>

      <div class="modal-block">
        <h4 class="modal-subtitle">POINTS TECHNIQUES CLÉS</h4>
        <ul class="modal-highlights">${highlightsMarkup}</ul>
      </div>

      <div class="modal-block">
        <h4 class="modal-subtitle">STACK TECHNIQUE</h4>
        <ul class="tag-list">${stackMarkup}</ul>
      </div>

      ${linksMarkup ? `<div class="modal-actions">${linksMarkup}</div>` : ""}
    </div>
  `;
}

/* 03. COMPÉTENCES — Layout deux colonnes */
export function renderLoadout(container, skillGroups, activeIndex = 0) {
  const safeIndex = Math.min(Math.max(activeIndex, 0), skillGroups.length - 1);
  const current = skillGroups[safeIndex];
  const currentMeta = SLOT_META[safeIndex % SLOT_META.length];

  const slotsMarkup = skillGroups
    .map((group, idx) => {
      const meta = SLOT_META[idx % SLOT_META.length];
      const isSelected = idx === safeIndex;
      return `
        <button
          type="button"
          class="equip-slot ${isSelected ? "is-selected" : ""}"
          data-equip-index="${idx}"
          aria-pressed="${isSelected}"
        >
          <span class="equip-slot-top">
            <span>${escapeHtml(group.slot)}</span>
            <span class="equip-slot-type">${meta.icon} ${meta.type}</span>
          </span>
          <strong class="equip-slot-name">${escapeHtml(group.title)}</strong>
          <span class="equip-slot-count">${group.items.length} domaines principaux</span>
        </button>
      `;
    })
    .join("");

  const specsMarkup = current.items
    .map(
      (item) => `
        <div class="equip-spec-row">
          <div class="equip-spec-head">
            <strong>${escapeHtml(item.name)}</strong>
            ${item.scope ? `<span class="equip-spec-scope">${escapeHtml(item.scope)}</span>` : ""}
          </div>
          <span class="equip-spec-detail">${escapeHtml(item.detail)}</span>
        </div>
      `
    )
    .join("");

  container.className = "equip-layout";
  container.innerHTML = `
    <div class="equip-slots" role="group" aria-label="Pôles de compétences">
      ${slotsMarkup}
    </div>

    <article class="equip-inspector" aria-live="polite">
      <header class="equip-inspector-head">
        <div>
          <span class="equip-inspector-label">${currentMeta.type} // ${escapeHtml(current.slot)}</span>
          <h3 class="equip-inspector-title">${escapeHtml(current.title)}</h3>
        </div>
        <span class="equip-badge-big">${escapeHtml(current.tag)}</span>
      </header>
      <div class="equip-specs">
        ${specsMarkup}
      </div>
    </article>
  `;
}

/* 04. PARCOURS — Cartes chronologiques encadrées */
export function renderTimeline(container, entries) {
  container.innerHTML = entries
    .map((entry) => {
      const detailsMarkup = entry.details
        .map((line) => `<li>${escapeHtml(line)}</li>`)
        .join("");

      return `
        <li class="confidant-entry timeline-entry">
          <div class="arcana-card">
            <span class="arcana-name">${escapeHtml(entry.badge)}</span>
            <strong class="arcana-numeral">${escapeHtml(entry.numeral)}</strong>
            <span class="arcana-period">${escapeHtml(entry.period)}</span>
          </div>
          <article class="confidant-body">
            <div class="confidant-top">
              <span class="timeline-type">${escapeHtml(entry.type)} · ${escapeHtml(entry.period)}</span>
              <span class="confidant-rank-pill">${escapeHtml(entry.status)}</span>
            </div>
            <h3 class="timeline-title">${escapeHtml(entry.title)}</h3>
            <p class="timeline-place">${escapeHtml(entry.place)}</p>
            <ul class="timeline-details">${detailsMarkup}</ul>
          </article>
        </li>
      `;
    })
    .join("");
}

/* 05. CONTACT — Messagerie directe */
export function renderContact(container, info) {
  const linksReplies = info.links
    .map(
      (link) => `
        <a class="im-reply-btn" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">
          ▸ ${escapeHtml(link.label)} ↗
        </a>
      `
    )
    .join("");

  container.innerHTML = `
    <div class="phone-shell">
      <header class="phone-topbar">
        <div class="im-logo">
          <span class="im-logo-badge">MSG</span>
          <span>CONTACT DIRECT</span>
        </div>
        <span class="phone-meta">● DISPONIBLE</span>
      </header>

      <div class="im-feed" id="im-feed" aria-live="polite">
        <div class="im-msg">
          <div class="im-avatar" aria-hidden="true">SC</div>
          <div class="im-bubble">
            Bonjour. ${escapeHtml(info.availability)}.
          </div>
        </div>

        <div class="im-msg">
          <div class="im-avatar" aria-hidden="true">SC</div>
          <div class="im-bubble">
            Localisation : <strong>${escapeHtml(info.location)}</strong>. Vous pouvez me contacter directement par email :<br />
            <code>${escapeHtml(info.email)}</code>
          </div>
        </div>
      </div>

      <div class="im-composer">
        <span class="im-composer-hint">ACTIONS RAPIDES :</span>
        <div class="im-quick-replies">
          <button
            type="button"
            class="im-reply-btn im-reply-btn--primary"
            id="copy-email-btn"
            data-email="${escapeHtml(info.email)}"
          >
            COPIER L'EMAIL
          </button>
          <a class="im-reply-btn" href="mailto:${escapeHtml(info.email)}">
            ▸ ENVOYER UN MAIL
          </a>
          ${linksReplies}
        </div>
      </div>
    </div>
  `;
}

export function appendImMessage(feedEl, sender, text) {
  if (!feedEl) return;
  const isUser = sender === "user";
  const msgEl = document.createElement("div");
  msgEl.className = `im-msg ${isUser ? "im-msg--user" : ""}`;
  msgEl.innerHTML = `
    <div class="im-avatar" aria-hidden="true">${isUser ? "VOUS" : "SC"}</div>
    <div class="im-bubble">${escapeHtml(text)}</div>
  `;
  feedEl.appendChild(msgEl);
  feedEl.scrollTop = feedEl.scrollHeight;
}
