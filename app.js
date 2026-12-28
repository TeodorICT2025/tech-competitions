(() => {
  "use strict";

  const state = {
    category: "Competitions",
    tags: new Set(),
    majors: new Set(),
    formats: new Set(),
    type: "all",
    query: "",
  };

  const tabs = document.getElementById("tabs");
  const tagChips = document.getElementById("tag-chips");
  const majorChips = document.getElementById("major-chips");
  const formatChips = document.getElementById("format-chips");
  const typeSelect = document.getElementById("type-select");
  const searchInput = document.getElementById("search");
  const cards = document.getElementById("cards");
  const empty = document.getElementById("empty");
  const count = document.getElementById("count");
  const resetBtn = document.getElementById("reset");

  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
    );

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

  function buildChips(container, list, kind, allLabel) {
    container.innerHTML = "";
    const all = document.createElement("button");
    all.type = "button";
    all.className = "chip";
    all.dataset[kind] = "all";
    all.textContent = allLabel;
    container.appendChild(all);

    for (const item of list) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      b.dataset[kind] = item;
      b.textContent = item;
      container.appendChild(b);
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
            <p class="more"><span class="muted">More info:</span> ${info}</p>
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

  function syncChips(container, kind, set) {
    [...container.querySelectorAll(".chip")].forEach((b) => {
      const active = b.dataset[kind] === "all" ? set.size === 0 : set.has(b.dataset[kind]);
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", String(active));
    });
  }

  function render() {
    const list = COMPETITIONS.filter(matches);
    const total = COMPETITIONS.filter((c) => c.category === state.category).length;
    cards.innerHTML = list.map(cardHTML).join("");
    empty.hidden = list.length > 0;
    count.textContent =
      list.length === total
        ? `Showing all ${total} in ${state.category}`
        : `Showing ${list.length} of ${total} in ${state.category}`;

    [...tabs.querySelectorAll(".tab")].forEach((b) => {
      b.classList.toggle("active", b.dataset.category === state.category);
      b.setAttribute("aria-selected", String(b.dataset.category === state.category));
    });

    syncChips(tagChips, "tag", state.tags);
    syncChips(majorChips, "major", state.majors);
    syncChips(formatChips, "format", state.formats);
  }

  function toggleFilter(kind, value) {
    let set;
    if (kind === "tag") set = state.tags;
    else if (kind === "major") set = state.majors;
    else if (kind === "format") set = state.formats;

    if (value === "all") {
      set.clear();
    } else if (set.has(value)) {
      set.delete(value);
    } else {
      set.add(value);
    }
    render();
  }

  function resetAll() {
    state.tags.clear();
    state.majors.clear();
    state.formats.clear();
    state.type = "all";
    state.query = "";
    typeSelect.value = "all";
    searchInput.value = "";
    render();
  }

  tabs.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-category]");
    if (b) {
      state.category = b.dataset.category;
      render();
    }
  });

  tagChips.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-tag]");
    if (b) toggleFilter("tag", b.dataset.tag);
  });

  majorChips.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-major]");
    if (b) toggleFilter("major", b.dataset.major);
  });

  formatChips.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-format]");
    if (b) toggleFilter("format", b.dataset.format);
  });

  cards.addEventListener("click", (e) => {
    const t = e.target.closest("button[data-tag]");
    const m = e.target.closest("button[data-major]");
    if (t) toggleFilter("tag", t.dataset.tag);
    else if (m) toggleFilter("major", m.dataset.major);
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
  buildChips(tagChips, TAGS, "tag", "All tags");
  buildChips(majorChips, MAJORS, "major", "All majors");
  buildChips(formatChips, FORMATS, "format", "All formats");
  renderTypes();
  render();
})();
