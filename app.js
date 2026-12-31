(() => {
  "use strict";

  const state = {
    category: "Competitions",
    majors: new Set(),
    tags: new Set(),
    formats: new Set(),
    type: "all",
    query: "",
  };

  const tabs = document.getElementById("tabs");
  const typeSelect = document.getElementById("type-select");
  const searchInput = document.getElementById("search");
  const cards = document.getElementById("cards");
  const empty = document.getElementById("empty");
  const count = document.getElementById("count");
  const resetBtn = document.getElementById("reset");

  const dropdowns = {};

  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
    );

  const optionsFor = (kind) =>
    kind === "major" ? MAJORS : kind === "tag" ? TAGS : kind === "format" ? FORMATS : [];

  const setFor = (kind) =>
    kind === "major" ? state.majors : kind === "tag" ? state.tags : kind === "format" ? state.formats : null;

  function renderTabs() {
    tabs.innerHTML = "";
    for (const cat of CATEGORIES) {
      const n = COMPETITIONS.filter((c) => c.category === cat).length;
      const b = document.createElement("button");
      b.type = "button";
      b.className = "tab";
      b.dataset.category = cat;
      b.innerHTML = `${esc(cat)} <span class="tab-count">${n}</span>`;
      tabs.appendChild(b);
    }
  }

  function buildDropdown(container, kind, label) {
    const dd = document.createElement("div");
    dd.className = "dd";

    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "dd-toggle";
    toggle.setAttribute("aria-expanded", "false");
    toggle.innerHTML =
      `<span class="dd-label">${esc(label)}</span>` +
      `<span class="dd-count" hidden></span>` +
      `<span class="dd-caret">▾</span>`;

    const menu = document.createElement("div");
    menu.className = "dd-menu";
    menu.hidden = true;

    dd.appendChild(toggle);
    dd.appendChild(menu);
    container.appendChild(dd);

    dropdowns[kind] = { toggle, menu, countEl: toggle.querySelector(".dd-count") };

    toggle.addEventListener("click", () => {
      const willOpen = menu.hidden;
      closeAllMenus();
      if (willOpen) {
        renderMenu(kind);
        menu.hidden = false;
        menu.style.left = "0px";
        const overflow = menu.getBoundingClientRect().right - document.documentElement.clientWidth + 12;
        if (overflow > 0) menu.style.left = -overflow + "px";
        toggle.classList.add("open");
        toggle.setAttribute("aria-expanded", "true");
      }
    });

    menu.addEventListener("change", (e) => {
      const cb = e.target;
      if (cb && cb.type === "checkbox") {
        const set = setFor(kind);
        if (cb.checked) set.add(cb.value);
        else set.delete(cb.value);
        render();
      }
    });
  }

  function renderMenu(kind) {
    const rec = dropdowns[kind];
    const set = setFor(kind);
    rec.menu.innerHTML = "";
    for (const opt of optionsFor(kind)) {
      const lab = document.createElement("label");
      lab.className = "dd-option";
      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.value = opt;
      cb.checked = set.has(opt);
      lab.appendChild(cb);
      lab.appendChild(document.createTextNode(opt));
      rec.menu.appendChild(lab);
    }
  }

  function closeAllMenus() {
    for (const k in dropdowns) {
      dropdowns[k].menu.hidden = true;
      dropdowns[k].toggle.classList.remove("open");
      dropdowns[k].toggle.setAttribute("aria-expanded", "false");
    }
  }

  function renderTypes() {
    const types = [...new Set(COMPETITIONS.map((c) => c.type))].sort();
    const opt = document.createElement("option");
    opt.value = "all";
    opt.textContent = "All types";
    typeSelect.appendChild(opt);
    for (const t of types) {
      const o = document.createElement("option");
      o.value = t;
      o.textContent = t;
      typeSelect.appendChild(o);
    }
    typeSelect.value = state.type;
  }

  function matches(c) {
    if (c.category !== state.category) {
      return false;
    }
    if (state.tags.size > 0 && !c.tags.some((t) => state.tags.has(t))) {
      return false;
    }
    if (state.majors.size > 0 && !c.majors.some((m) => state.majors.has(m))) {
      return false;
    }
    if (state.formats.size > 0 && !state.formats.has(c.format)) {
      return false;
    }
    if (state.type !== "all" && c.type !== state.type) {
      return false;
    }
    if (state.query) {
      const q = state.query.toLowerCase();
      const hay = (
        c.title + " " + c.overview + " " + c.type + " " + (c.eligibility || "") + " " +
        c.majors.join(" ") + " " + c.tags.join(" ")
      ).toLowerCase();
      if (!hay.includes(q)) {
        return false;
      }
    }
    return true;
  }

  function cardHTML(c) {
    const catTags = c.tags
      .map((t) => `<button type="button" class="ctag" data-tag="${esc(t)}">${esc(t)}</button>`)
      .join("");
    const majorTags = c.majors
      .map((m) => `<button type="button" class="tag" data-major="${esc(m)}">${esc(m)}</button>`)
      .join("");
    const dates = c.keyDates.map((d) => `<li>${esc(d)}</li>`).join("");
    const sourceLink = (label, url) =>
      `<a class="src link" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`;
    const sources = c.moreInfo.map((item) =>
      typeof item === "string" ? `<span class="src">${esc(item)}</span>` : sourceLink(item.label, item.url)
    );
    if (c.url) sources.unshift(sourceLink(c.urlLabel || "Official site", c.url));

    const details = c.eligibility ? `
      <details class="block">
        <summary>Eligibility, cost &amp; ratings</summary>
        <p><strong>Who can enter:</strong> ${esc(c.eligibility)}</p>
        <p><strong>Cost:</strong> ${esc(c.cost)}</p>
        <p><strong>Recognition:</strong> ${esc(c.rating)}</p>
        ${c.difficulty ? `<p><strong>Technical difficulty:</strong> ${esc(c.difficulty)}</p>` : ""}
        <p><strong>NYUSH participation:</strong> ${esc(c.nyush || "Not verified")}</p>
      </details>` : "";

    return `
      <li class="card">
        <header class="card-head">
          <h2>${esc(c.title)}</h2>
          <div class="badges">
            <span class="badge badge-type">${esc(c.type)}</span>
            ${c.format ? `<span class="badge badge-format">${esc(c.format)}</span>` : ""}
          </div>
        </header>
        ${c.location ? `<p class="loc">📍 ${esc(c.location)}</p>` : ""}
        <p class="overview">${esc(c.overview)}</p>
        <div class="cols">
          <div class="block">
            <h3>Key dates</h3>
            <ul class="dates">${dates}</ul>
          </div>
          <div class="block">
            <h3>Recognition &amp; benefits</h3>
            <p>${esc(c.recognition)}</p>
            <p class="more"><span class="muted">More info:</span> ${sources.join(" · ")}</p>
          </div>
        </div>
        ${details}
        <footer class="card-foot">
          <span class="majors-label">Tags</span>
          <div class="tags">${catTags}</div>
          <span class="majors-label">Relevant majors</span>
          <div class="tags">${majorTags}</div>
          ${c.note ? `<span class="note-sm">${esc(c.note)}</span>` : ""}
        </footer>
      </li>`;
  }

  function render() {
    const list = COMPETITIONS
      .filter(matches)
      .sort((a, b) => (b.sortDate || "0000").localeCompare(a.sortDate || "0000"));
    const total = COMPETITIONS.filter((c) => c.category === state.category).length;
    cards.innerHTML = list.map(cardHTML).join("");
    empty.hidden = list.length > 0;
    count.textContent =
      list.length === total
        ? `Showing all ${total}`
        : `Showing ${list.length} of ${total}`;

    [...tabs.querySelectorAll(".tab")].forEach((b) => {
      b.classList.toggle("active", b.dataset.category === state.category);
      b.setAttribute("aria-selected", String(b.dataset.category === state.category));
    });

    for (const kind in dropdowns) {
      const rec = dropdowns[kind];
      const n = setFor(kind).size;
      rec.countEl.hidden = n === 0;
      rec.countEl.textContent = n;
      rec.toggle.classList.toggle("active", n > 0);
    }
  }

  function resetAll() {
    state.majors.clear();
    state.tags.clear();
    state.formats.clear();
    state.type = "all";
    state.query = "";
    typeSelect.value = "all";
    searchInput.value = "";
    render();
  }

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const open = document.querySelector(".dd-toggle.open");
    if (open) {
      closeAllMenus();
      open.focus();
    }
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".dd")) closeAllMenus();
  });

  tabs.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-category]");
    if (b) {
      state.category = b.dataset.category;
      render();
    }
  });

  cards.addEventListener("click", (e) => {
    const t = e.target.closest("button[data-tag]");
    const m = e.target.closest("button[data-major]");
    if (t) {
      state.tags.add(t.dataset.tag);
      render();
    } else if (m) {
      state.majors.add(m.dataset.major);
      render();
    }
  });

  typeSelect.addEventListener("change", () => {
    state.type = typeSelect.value;
    render();
  });

  searchInput.addEventListener("input", () => {
    state.query = searchInput.value.trim();
    render();
  });

  resetBtn.addEventListener("click", resetAll);

  document.getElementById("archive").innerHTML = ARCHIVE.slice()
    .sort((a, b) => b.sortDate.localeCompare(a.sortDate))
    .map((c) => `<li>${esc(c.sortDate)} · <a href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">${esc(c.title)} ↗</a></li>`)
    .join("");

  renderTabs();
  buildDropdown(document.getElementById("dd-major"), "major", "Majors");
  buildDropdown(document.getElementById("dd-tag"), "tag", "Tags");
  buildDropdown(document.getElementById("dd-format"), "format", "Format");
  renderTypes();
  render();
})();
