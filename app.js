(() => {
  "use strict";

  const state = {
    majors: new Set(),
    type: "all",
    query: "",
    stemOnly: true,
  };

  const majorChips = document.getElementById("major-chips");
  const typeSelect = document.getElementById("type-select");
  const searchInput = document.getElementById("search");
  const stemToggle = document.getElementById("stem-only");
  const cards = document.getElementById("cards");
  const empty = document.getElementById("empty");
  const count = document.getElementById("count");
  const resetBtn = document.getElementById("reset");

  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
    );

  const visibleMajors = () => (state.stemOnly ? STEM_MAJORS : MAJORS);

  function renderMajorChips() {
    majorChips.innerHTML = "";
    const all = document.createElement("button");
    all.type = "button";
    all.className = "chip";
    all.dataset.major = "all";
    all.textContent = "All majors";
    majorChips.appendChild(all);

    for (const m of visibleMajors()) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      b.dataset.major = m;
      b.textContent = m;
      if (STEM_MAJORS.includes(m)) {
        const pill = document.createElement("span");
        pill.className = "stem-pill";
        pill.textContent = "STEM";
        b.appendChild(pill);
      }
      majorChips.appendChild(b);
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
    if (state.majors.size > 0 && !c.majors.some((m) => state.majors.has(m))) {
      return false;
    }
    if (state.type !== "all" && c.type !== state.type) {
      return false;
    }
    if (state.query) {
      const q = state.query.toLowerCase();
      const hay = (c.title + " " + c.overview + " " + c.type + " " + c.majors.join(" ")).toLowerCase();
      if (!hay.includes(q)) {
        return false;
      }
    }
    return true;
  }

  function cardHTML(c) {
    const shownMajors = state.stemOnly
      ? c.majors.filter((m) => STEM_MAJORS.includes(m))
      : c.majors;
    const majorTags = shownMajors
      .map((m) => `<button type="button" class="tag" data-major="${esc(m)}">${esc(m)}</button>`)
      .join("");
    const isStem = c.majors.some((m) => STEM_MAJORS.includes(m));
    const dates = c.keyDates.map((d) => `<li>${esc(d)}</li>`).join("");
    const info = c.moreInfo.map((i) => `<span class="src">${esc(i)}</span>`).join(" · ");

    return `
      <li class="card">
        <header class="card-head">
          <h2>${esc(c.title)}</h2>
          <div class="badges">
            <span class="badge badge-type">${esc(c.type)}</span>
            ${c.format ? `<span class="badge badge-format">${esc(c.format)}</span>` : ""}
            ${isStem ? `<span class="badge badge-stem">STEM</span>` : ""}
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
          <span class="majors-label">Relevant majors</span>
          <div class="tags">${majorTags}</div>
          ${c.note ? `<span class="note-sm">${esc(c.note)}</span>` : ""}
        </footer>
      </li>`;
  }

  function render() {
    const list = COMPETITIONS.filter(matches);
    cards.innerHTML = list.map(cardHTML).join("");
    empty.hidden = list.length > 0;
    count.textContent =
      list.length === COMPETITIONS.length
        ? `Showing all ${COMPETITIONS.length} events`
        : `Showing ${list.length} of ${COMPETITIONS.length} events`;

    [...majorChips.querySelectorAll(".chip")].forEach((b) => {
      const active =
        b.dataset.major === "all"
          ? state.majors.size === 0
          : state.majors.has(b.dataset.major);
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", String(active));
    });
  }

  function toggleMajor(m) {
    if (m === "all") {
      state.majors.clear();
    } else if (state.majors.has(m)) {
      state.majors.delete(m);
    } else {
      state.majors.add(m);
    }
    render();
  }

  function resetAll() {
    state.majors.clear();
    state.type = "all";
    state.query = "";
    state.stemOnly = true;
    stemToggle.checked = true;
    typeSelect.value = "all";
    searchInput.value = "";
    renderMajorChips();
    render();
  }

  majorChips.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-major]");
    if (b) toggleMajor(b.dataset.major);
  });

  cards.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-major]");
    if (b) toggleMajor(b.dataset.major);
  });

  typeSelect.addEventListener("change", () => {
    state.type = typeSelect.value;
    render();
  });

  searchInput.addEventListener("input", () => {
    state.query = searchInput.value.trim();
    render();
  });

  stemToggle.addEventListener("change", () => {
    state.stemOnly = stemToggle.checked;
    if (state.stemOnly) {
      for (const m of [...state.majors]) {
        if (!STEM_MAJORS.includes(m)) state.majors.delete(m);
      }
    }
    renderMajorChips();
    render();
  });

  resetBtn.addEventListener("click", resetAll);

  renderMajorChips();
  renderTypes();
  render();
})();
