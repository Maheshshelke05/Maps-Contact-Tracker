(() => {
  "use strict";

  const STORAGE_KEY = "mct_data";
  const STATUSES = [
    { value: "contacted",      emoji: "📨", label: "Contacted" },
    { value: "replied",        emoji: "💬", label: "Replied" },
    { value: "followup",       emoji: "🔔", label: "Follow Up" },
    { value: "deal",           emoji: "🤝", label: "Deal Done" },
    { value: "not_interested", emoji: "👎", label: "Not Interested" }
  ];

  const NAME_SELECTORS = [
    'h1.DUwDvf',
    'h1[class*="fontHeadlineLarge"]',
    '[data-attrid="title"] span',
    '.x3AX1-LfntMc-header-title-title span'
  ];

  let currentKey = null;
  let retryTimer = null;
  let minimized  = false;

  const $   = id => document.getElementById(id);
  const esc = s  => String(s)
    .replace(/&/g,"&amp;").replace(/</g,"&lt;")
    .replace(/>/g,"&gt;").replace(/"/g,"&quot;");

  function getBusinessKey() {
    const m = location.pathname.match(/\/place\/([^/@][^/]*)/);
    return m ? decodeURIComponent(m[1]).replace(/\+/g," ").trim() : null;
  }

  function getBusinessName() {
    for (const sel of NAME_SELECTORS) {
      const el = document.querySelector(sel);
      if (el?.innerText?.trim()) return el.innerText.trim();
    }
    return null;
  }

  function fmtDate(iso) {
    return new Date(iso).toLocaleDateString("en-IN", {
      day: "2-digit", month: "short", year: "numeric"
    });
  }

  function getStatus(v) { return STATUSES.find(s => s.value === v) || STATUSES[0]; }

  function loadData(cb) {
    chrome.storage.local.get([STORAGE_KEY], r => cb(r[STORAGE_KEY] || {}));
  }

  function saveRecord(key, record, cb) {
    loadData(data => {
      data[key] = record;
      chrome.storage.local.set({ [STORAGE_KEY]: data }, cb);
    });
  }

  function deleteRecord(key, cb) {
    loadData(data => {
      delete data[key];
      chrome.storage.local.set({ [STORAGE_KEY]: data }, cb);
    });
  }

  function removeWidget() {
    $("mct-widget")?.remove();
    $("mct-overlay")?.remove();
  }

  // SVG icons
  const SVG = {
    plus:  `<svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M6.5 2v9M2 6.5h9" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
    edit:  `<svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M8.5 1.5l2 2-7 7H1.5v-2l7-7z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>`,
    trash: `<svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 3h8M5 3V2h2v1M4 3v7h4V3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    check: `<svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M2 7l3.5 3.5L11 3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    minus: `<svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 5h6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    chevron: `<svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 3.5l3 3 3-3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  };

  // ── Widget ────────────────────────────────────────────────────────────────
  function renderWidget(key, record) {
    removeWidget();
    const bizName = getBusinessName() || key;
    const w = document.createElement("div");
    w.id = "mct-widget";
    if (minimized) w.classList.add("mct-minimized");

    const header = `
      <div class="mct-header">
        <span class="mct-logo">${record ? "✅" : "📍"}</span>
        <div class="mct-title-wrap">
          <div class="mct-title">${record ? "Already Contacted" : "Maps Tracker"}</div>
          <div class="mct-biz-name">${esc(bizName)}</div>
        </div>
        <button class="mct-toggle" id="mct-toggle" title="Minimize">
          ${minimized ? SVG.chevron : SVG.minus}
        </button>
      </div>`;

    if (!record) {
      w.innerHTML = `${header}
        <div class="mct-body">
          <button class="mct-btn-primary" id="mct-open-form">
            ${SVG.plus} Mark as Contacted
          </button>
        </div>`;
    } else {
      const st = getStatus(record.status);
      w.innerHTML = `${header}
        <div class="mct-body">
          <div class="mct-badge" data-status="${record.status}">
            <span class="mct-badge-icon">${st.emoji}</span>
            <div class="mct-badge-info">
              <span class="mct-status">${st.label}</span>
              <span class="mct-date">${fmtDate(record.date)}</span>
            </div>
          </div>
          ${record.note ? `<div class="mct-note">${esc(record.note)}</div>` : ""}
          <div class="mct-actions">
            <button class="mct-btn-secondary" id="mct-edit">${SVG.edit} Edit</button>
            <button class="mct-btn-danger" id="mct-delete">${SVG.trash} Delete</button>
          </div>
        </div>`;
    }

    document.body.appendChild(w);
    requestAnimationFrame(() => w.classList.add("mct-visible"));

    $("mct-toggle").addEventListener("click", e => {
      e.stopPropagation();
      minimized = !minimized;
      w.classList.toggle("mct-minimized", minimized);
      $("mct-toggle").innerHTML = minimized ? SVG.chevron : SVG.minus;
      $("mct-toggle").title = minimized ? "Expand" : "Minimize";
    });

    if (!record) {
      $("mct-open-form").addEventListener("click", () => showForm(key, null));
    } else {
      $("mct-edit").addEventListener("click",   () => showForm(key, record));
      $("mct-delete").addEventListener("click", () => {
        if (!confirm("Remove this contact?")) return;
        deleteRecord(key, () => renderWidget(key, null));
      });
    }
  }

  // ── Form overlay ──────────────────────────────────────────────────────────
  function showForm(key, existing) {
    $("mct-overlay")?.remove();
    const ov  = document.createElement("div");
    ov.id     = "mct-overlay";
    const name = getBusinessName() || key;

    const opts = STATUSES.map(s => `
      <label class="mct-radio">
        <input type="radio" name="mct-status" value="${s.value}"
          ${(existing ? existing.status === s.value : s.value === "contacted") ? "checked" : ""}>
        <span class="mct-radio-dot"></span>
        <span class="mct-radio-label">${s.emoji} ${s.label}</span>
      </label>`).join("");

    ov.innerHTML = `
      <div class="mct-form" role="dialog" aria-modal="true">
        <div class="mct-form-header">
          <div class="mct-form-title">
            <span class="mct-form-icon">📋</span>
            <div class="mct-form-title-text">
              <strong>Contact Details</strong>
              <div class="mct-form-biz">${esc(name)}</div>
            </div>
          </div>
          <button class="mct-close" id="mct-close-form" aria-label="Close">✕</button>
        </div>
        <div class="mct-status-grid">${opts}</div>
        <textarea id="mct-note-input"
          placeholder="Phone number, contact name, what was discussed…"
          maxlength="300">${existing ? esc(existing.note || "") : ""}</textarea>
        <div class="mct-char-count"><span id="mct-char">0</span> / 300</div>
        <div class="mct-form-footer">
          <button class="mct-btn-ghost" id="mct-cancel">Cancel</button>
          <button class="mct-btn-primary" id="mct-save">
            ${SVG.check} Save Contact
          </button>
        </div>
      </div>`;

    document.body.appendChild(ov);
    requestAnimationFrame(() => ov.classList.add("mct-visible"));

    const noteEl = $("mct-note-input");
    const charEl = $("mct-char");
    charEl.textContent = noteEl.value.length;
    noteEl.addEventListener("input", () => {
      const len = noteEl.value.length;
      charEl.textContent = len;
      charEl.style.color = len > 270 ? "#e94560" : "";
    });

    const close = () => {
      ov.classList.remove("mct-visible");
      setTimeout(() => ov.remove(), 220);
    };

    $("mct-close-form").addEventListener("click", close);
    $("mct-cancel").addEventListener("click", close);
    ov.addEventListener("click", e => { if (e.target === ov) close(); });
    ov.addEventListener("keydown", e => { if (e.key === "Escape") close(); });

    $("mct-save").addEventListener("click", () => {
      const status = ov.querySelector("input[name='mct-status']:checked")?.value || "contacted";
      const note   = noteEl.value.trim();
      const record = {
        name:    getBusinessName() || key,
        status,
        note,
        date:    existing?.date || new Date().toISOString(),
        updated: new Date().toISOString()
      };
      const btn = $("mct-save");
      btn.disabled = true;
      btn.innerHTML = `<span class="mct-spin">⟳</span> Saving…`;
      saveRecord(key, record, () => { close(); renderWidget(key, record); });
    });
  }

  // ── SPA navigation ────────────────────────────────────────────────────────
  function onNavigate() {
    clearTimeout(retryTimer);
    const key = getBusinessKey();
    if (!key) { removeWidget(); currentKey = null; return; }
    if (key === currentKey) return;
    currentKey = key;
    removeWidget();

    const tryRender = (attempt = 0) => {
      if (getBusinessName() || attempt >= 5) {
        loadData(data => renderWidget(key, data[key] || null));
      } else {
        retryTimer = setTimeout(() => tryRender(attempt + 1), Math.min(300 * (attempt + 1), 2000));
      }
    };
    tryRender();
  }

  let lastUrl = location.href;
  new MutationObserver(() => {
    if (location.href !== lastUrl) { lastUrl = location.href; onNavigate(); }
  }).observe(document.documentElement, { childList: true, subtree: true });

  window.addEventListener("popstate", onNavigate);
  onNavigate();

})();
