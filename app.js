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
        toggle.classList.add("open");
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
        c.title + " " + c.overview + " " + c.type + " " +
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
    const info = c.moreInfo.map((i) => `<span class="src">${esc(i)}</span>`).join(" · ");
    const link = c.url
      ? `<a class="src link" href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">Official site ↗</a>`
      : "";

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
            <p class="more"><span class="muted">More info:</span> ${info}${link ? ` · ${link}` : ""}</p>
          </div>
        </div>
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
      .sort((a, b) => (a.sortDate || "9999").localeCompare(b.sortDate || "9999"));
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

  renderTabs();
  buildDropdown(document.getElementById("dd-major"), "major", "Majors");
  buildDropdown(document.getElementById("dd-tag"), "tag", "Tags");
  buildDropdown(document.getElementById("dd-format"), "format", "Format");
  renderTypes();
  render();
})();
