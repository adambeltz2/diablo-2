/* ============================================================
   META MOO — behaviour
   ============================================================ */

(function () {
  "use strict";

  const ACCENTS = {
    Amazon: "#7ea55f",
    Assassin: "#9b6fb0",
    Barbarian: "#b4503c",
    Druid: "#b5793a",
    Necromancer: "#5f9b8f",
    Paladin: "#c9a45f",
    Sorceress: "#5f88c0",
    Warlock: "#8a76c0"
  };

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  /* ---------------- runes & orbs ---------------- */

  /* Original angular glyphs in the spirit of the runes — not game art. */
  const UI_SPRITE =
    '<svg class="ui-sprite" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">' +
    '<symbol id="rune-el" viewBox="0 0 12 18"><path d="M6 1v16M6 4 2 8M6 7l4 4M6 12l-4 4" fill="none" stroke="currentColor" stroke-width="1.7"/></symbol>' +
    '<symbol id="rune-tir" viewBox="0 0 12 18"><path d="M6 17V3M6 8 2 3M6 8l4-5M2 13h8" fill="none" stroke="currentColor" stroke-width="1.7"/></symbol>' +
    '<symbol id="rune-ral" viewBox="0 0 12 18"><path d="M3 17V2h3l3 3-3 3H3M6 8l4 9" fill="none" stroke="currentColor" stroke-width="1.7"/></symbol>' +
    '<symbol id="rune-tal" viewBox="0 0 12 18"><path d="M6 2v15M2 2h8M2 8h8" fill="none" stroke="currentColor" stroke-width="1.7"/></symbol>' +
    '<symbol id="rune-thul" viewBox="0 0 12 18"><path d="M3 1v16M3 4h3l3 3-3 3H3" fill="none" stroke="currentColor" stroke-width="1.7"/></symbol>' +
    '<symbol id="rune-amn" viewBox="0 0 12 18"><path d="M6 1 1 17M6 1l5 16M2.4 11h7.2" fill="none" stroke="currentColor" stroke-width="1.7"/></symbol>' +
    '<symbol id="rune-ist" viewBox="0 0 12 18"><path d="M6 1v16M2 5l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.7"/></symbol>' +
    '<symbol id="orb-life" viewBox="0 0 20 20"><circle cx="10" cy="10" r="8.2" fill="#2a0b08" stroke="#e8c07a" stroke-width="1.1" stroke-opacity=".65"/><circle cx="10" cy="10" r="6.6" fill="#a8231b"/><path d="M3.9 9a6.6 6.6 0 0 0 12.2 0Z" fill="#d8563a" opacity=".55"/><ellipse cx="7" cy="6.2" rx="1.9" ry="2.6" fill="#fff" opacity=".28" transform="rotate(-20 7 6.2)"/></symbol>' +
    '<symbol id="orb-mana" viewBox="0 0 20 20"><circle cx="10" cy="10" r="8.2" fill="#060f1f" stroke="#e8c07a" stroke-width="1.1" stroke-opacity=".65"/><circle cx="10" cy="10" r="6.6" fill="#24508f"/><path d="M3.9 9a6.6 6.6 0 0 0 12.2 0Z" fill="#4f8fd6" opacity=".55"/><ellipse cx="7" cy="6.2" rx="1.9" ry="2.6" fill="#fff" opacity=".28" transform="rotate(-20 7 6.2)"/></symbol>' +
    "</svg>";

  const RUNE_CYCLE = ["el", "tir", "ral", "tal", "thul", "amn", "ist"];

  function runeMark(name) {
    return '<svg class="rune" viewBox="0 0 12 18" aria-hidden="true" focusable="false"><use href="#rune-' + name + '"/></svg>';
  }

  function orbMark(name) {
    return '<svg class="orb" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><use href="#orb-' + name + '"/></svg>';
  }

  /* Puts a rune at the head of every section kicker and page eyebrow. */
  function initRunes() {
    document.body.insertAdjacentHTML("afterbegin", UI_SPRITE);
    $$(".kicker, .eyebrow").forEach((el, i) => {
      if (el.querySelector(".rune")) return;
      el.insertAdjacentHTML("afterbegin", runeMark(RUNE_CYCLE[i % RUNE_CYCLE.length]));
    });
  }

  function esc(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function meters(value, max) {
    let out = '<span class="meter">';
    for (let i = 1; i <= max; i++) out += '<i class="' + (i <= value ? "on" : "") + '"></i>';
    return out + "</span>";
  }

  function gearLabel(value) {
    if (value <= 2) return "Minimal gear";
    if (value === 3) return "Medium gear";
    return "High gear";
  }

  function onlineLabel(level) {
    return level <= 1 ? "Online at level 1" : "Online by level " + level;
  }

  /* ---------------- navigation ---------------- */

  /* Pages serves /builds for builds.html, so compare pages without the extension. */
  function pageKey(path) {
    const last = String(path || "").split("/").pop().replace(/\.html$/, "");
    return last === "" ? "index" : last;
  }

  /* A build or guide id: /build/<id> (the prerendered page) or ?b=<id> (old links). */
  function detailId(param, prefix) {
    const fromQuery = new URLSearchParams(location.search).get(param);
    if (fromQuery) return fromQuery;
    const parts = String(location.pathname || "")
      .split("/")
      .filter(Boolean)
      .map((part) => part.replace(/\.html$/, ""));
    const at = parts.indexOf(prefix);
    return at !== -1 && parts[at + 1] ? parts[at + 1] : "";
  }

  function initNav() {
    const toggle = $(".nav-toggle");
    const nav = $("#site-nav");
    if (toggle && nav) {
      toggle.addEventListener("click", () => {
        const open = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(open));
      });
    }
    const here = pageKey(location.pathname);
    $$(".site-nav a").forEach((link) => {
      if (pageKey(link.getAttribute("href")) === here) link.setAttribute("aria-current", "page");
    });
  }

  /* ---------------- build cards ---------------- */

  /* Original class illustrations. A build can point at its own image with build.art. */
  const CLASS_ART = {
    Amazon: "assets/img/classes/amazon.webp",
    Assassin: "assets/img/classes/assassin.webp",
    Barbarian: "assets/img/classes/barbarian.webp",
    Druid: "assets/img/classes/druid.webp",
    Necromancer: "assets/img/classes/necromancer.webp",
    Paladin: "assets/img/classes/paladin.webp",
    Sorceress: "assets/img/classes/sorceress.webp",
    Warlock: "assets/img/classes/warlock.webp",
  };

  /* The 16:9 crop each hub card loads. A card is about 364 px wide, so the
     pages that show a grid fetch these and leave the 880x1184 portrait to the
     build page. Written out in full: the deploy build fingerprints every file
     name, and a name built at run time from two halves would miss that. */
  const CLASS_ART_CARDS = {
    Amazon: "assets/img/classes/amazon-card.webp",
    Assassin: "assets/img/classes/assassin-card.webp",
    Barbarian: "assets/img/classes/barbarian-card.webp",
    Druid: "assets/img/classes/druid-card.webp",
    Necromancer: "assets/img/classes/necromancer-card.webp",
    Paladin: "assets/img/classes/paladin-card.webp",
    Sorceress: "assets/img/classes/sorceress-card.webp",
    Warlock: "assets/img/classes/warlock-card.webp",
  };

  function artFor(build) {
    if (!build) return "";
    return build.art || CLASS_ART[build.class] || "";
  }

  function cardArtFor(build) {
    if (!build) return "";
    return CLASS_ART_CARDS[build.class] || artFor(build);
  }

  /* Mirror title_within / build_title in tools/deploy-prep.py: the longest
     suffix that keeps a page title under the 60 characters a search shows. */
  function titleWithin(name, tails) {
    for (const tail of tails) if ((name + tail).length <= 60) return name + tail;
    return name;
  }

  function buildPageTitle(name) {
    return titleWithin(name + " SSF Build (D2R)", [
      ": Skills, Gear, Breakpoints",
      ": Skills, Gear",
      ": Skills"
    ]);
  }

  function buildCard(b) {
    return (
      '<article class="build-card reveal" style="--accent:' + ACCENTS[b.class] + '">' +
      '<figure class="card-art"><img src="' + cardArtFor(b) + '" alt="' + esc(b.class) + ' illustration" loading="lazy" width="728" height="410"></figure>' +
      '<div class="build-card-top">' +
      '<span class="class-tag">' + esc(b.class) + "</span>" +
      '<span class="chip">' + esc(b.archetype) + "</span>" +
      "</div>" +
      "<h3><a href=\"build.html?b=" + b.id + '">' + esc(b.name) + "</a></h3>" +
      '<div class="chip-row">' +
      b.damage.map((d) => '<span class="chip" data-dmg="' + esc(d) + '">' + esc(d) + "</span>").join("") +
      '<span class="chip">' + esc(onlineLabel(b.onlineBy)) + "</span>" +
      '<span class="chip chip-solo">Solo ' + b.solo.rating + "/5</span>" +
      "</div>" +
      "<p>" + esc(b.summary) + "</p>" +
      '<div class="card-foot">' +
      '<span class="meter-label">Power ' + meters(b.power, 5) + "</span>" +
      "<span>Gear " + meters(b.gearNeed, 5) + "</span>" +
      "</div>" +
      "</article>"
    );
  }

  function chronicleCard(c) {
    const played = BUILDS.find((b) => b.id === c.build);
    return (
      '<article class="chronicle-card reveal">' +
      '<img class="chronicle-portrait" src="' + artFor(played || { class: c.className }) + '" alt="' + esc(c.className) + ' portrait" loading="lazy" width="880" height="1184">' +
      '<span class="who">' + esc(c.character) + " · " + esc(c.className) + "</span>" +
      "<h3><a href=\"chronicle.html?id=" + c.id + '">' + esc(c.title) + "</a></h3>" +
      '<p class="quote">\u201C' + esc(c.quote) + '\u201D</p>' +
      '<p class="sum">' + esc(c.tagline) + "</p>" +
      '<div class="meta"><span>' + esc(c.era) + "</span><span>" + c.chapters.length + " entries</span>" +
      (played ? "<span>Played as the " + esc(played.name) + "</span>" : "") +
      "</div></article>"
    );
  }

  /* ---------------- home ---------------- */

  function renderHome() {
    const featured = $("#featured-builds");
    /* The build fills this page and drops data.js, so there is nothing to draw. */
    if (!featured || featured.hasAttribute("data-static")) return;
    if (featured) {
      featured.innerHTML = ["summoner", "trapper", "hammerdin"]
        .map((id) => BUILDS.find((b) => b.id === id))
        .filter(Boolean)
        .map(buildCard)
        .join("");
    }

    const guideList = $("#home-guides");
    if (guideList) {
      guideList.innerHTML = GUIDES.slice(0, 4)
        .map(
          (g) =>
            '<a class="guide-mini" href="guide.html?g=' + g.id + '">' +
            '<span class="cat">' + esc(g.category) + " · " + g.readTime + " min</span>" +
            "<strong>" + esc(g.title) + "</strong>" +
            '<span class="sum">' + esc(g.summary) + "</span></a>"
        )
        .join("");
    }

    const chronicleTeaser = $("#home-chronicles");
    if (chronicleTeaser) {
      chronicleTeaser.innerHTML = CHRONICLES.slice(0, 2).map(chronicleCard).join("");
    }
  }

  /* ---------------- builds index ---------------- */

  function renderBuildsIndex() {
    const grid = $("#build-grid");
    if (!grid) return;

    /* The build script drew the cards and the filter buttons, so this page has
       no data.js. Filter the cards that are already in the document. */
    if (grid.hasAttribute("data-static")) {
      const cards = $$(".build-card", grid);
      const filterWrap = $("#class-filters");
      const modeWrap = $("#mode-filters");
      const count = $("#build-count");
      let activeClass = "All";
      let activeMode = new URLSearchParams(location.search).get("mode") || "all";
      if (["all", "early", "solo"].indexOf(activeMode) === -1) activeMode = "all";
      let query = "";

      function draw() {
        let shown = 0;
        cards.forEach((card) => {
          const okClass = activeClass === "All" || card.dataset.class === activeClass;
          const okMode =
            activeMode === "all" ||
            (activeMode === "early" && card.dataset.early === "1") ||
            (activeMode === "solo" && card.dataset.solo === "1");
          const okQuery = !query || card.dataset.hay.indexOf(query) !== -1;
          const show = okClass && okMode && okQuery;
          card.style.display = show ? "" : "none";
          if (show) shown += 1;
        });
        let empty = $(".empty", grid);
        if (!shown && !empty) {
          empty = document.createElement("div");
          empty.className = "empty";
          empty.textContent = "No builds match that filter.";
          grid.appendChild(empty);
        } else if (shown && empty) {
          empty.remove();
        }
        if (count) count.textContent = shown + (shown === 1 ? " build" : " builds");
      }

      if (filterWrap) {
        filterWrap.addEventListener("click", (event) => {
          const button = event.target.closest(".filter-btn");
          if (!button) return;
          activeClass = button.dataset.class;
          $$(".filter-btn", filterWrap).forEach((other) =>
            other.setAttribute("aria-pressed", String(other === button))
          );
          draw();
        });
      }

      if (modeWrap) {
        const start = $('[data-mode="' + activeMode + '"]', modeWrap);
        if (start) {
          $$(".filter-btn", modeWrap).forEach((other) =>
            other.setAttribute("aria-pressed", String(other === start))
          );
        }
        modeWrap.addEventListener("click", (event) => {
          const button = event.target.closest(".filter-btn");
          if (!button) return;
          activeMode = button.dataset.mode;
          $$(".filter-btn", modeWrap).forEach((other) =>
            other.setAttribute("aria-pressed", String(other === button))
          );
          draw();
        });
      }

      const search = $("#build-search");
      if (search) {
        search.addEventListener("input", () => {
          query = search.value.trim().toLowerCase();
          draw();
        });
      }

      draw();
      return;
    }

    let activeClass = "All";
    let activeMode = new URLSearchParams(location.search).get("mode") || "all";
    if (["all", "early", "solo"].indexOf(activeMode) === -1) activeMode = "all";
    let query = "";

    const filterWrap = $("#class-filters");
    const classes = ["All"].concat(CLASS_ORDER.filter((c) => BUILDS.some((b) => b.class === c)));
    filterWrap.innerHTML = classes
      .map(
        (c) =>
          '<button class="filter-btn" type="button" data-class="' + esc(c) + '" aria-pressed="' +
          (c === "All") + '">' + esc(c === "All" ? "All classes" : c) + "</button>"
      )
      .join("");

    const modeWrap = $("#mode-filters");
    const modes = [
      { id: "all", label: "Every build" },
      { id: "early", label: "Early game (by level 24)", hint: "Builds that get their main skill by character level 24" },
      { id: "solo", label: "Solo self-found 4+" }
    ];
    if (modeWrap) {
      modeWrap.innerHTML =
        '<span class="filter-label">Stage</span>' +
        modes
          .map((m) => {
            const hint = m.hint ? ' title="' + esc(m.hint) + '"' : "";
            return (
              '<button class="filter-btn" type="button" data-mode="' + m.id + '" aria-pressed="' +
              (m.id === activeMode) + '"' + hint + ">" + esc(m.label) + "</button>"
            );
          })
          .join("");
    }

    function draw() {
      const list = BUILDS.filter((b) => {
        const okClass = activeClass === "All" || b.class === activeClass;
        const okMode =
          activeMode === "all" ||
          (activeMode === "early" && b.onlineBy <= 24) ||
          (activeMode === "solo" && b.solo.rating >= 4);
        const hay = (
          b.name + " " + b.class + " " + b.archetype + " " + b.damage.join(" ") + " " + b.summary
        ).toLowerCase();
        return okClass && okMode && hay.includes(query.toLowerCase());
      });
      grid.innerHTML = list.length ? list.map(buildCard).join("") : '<div class="empty">No builds match that filter.</div>';
      const count = $("#build-count");
      if (count) count.textContent = list.length + (list.length === 1 ? " build" : " builds");
    }

    filterWrap.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      activeClass = btn.dataset.class;
      $$(".filter-btn", filterWrap).forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      draw();
    });

    if (modeWrap) {
      modeWrap.addEventListener("click", (e) => {
        const btn = e.target.closest(".filter-btn");
        if (!btn) return;
        activeMode = btn.dataset.mode;
        $$(".filter-btn", modeWrap).forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        draw();
      });
    }

    const search = $("#build-search");
    if (search) {
      search.addEventListener("input", () => {
        query = search.value.trim();
        draw();
      });
    }

    draw();
  }

  /* ---------------- build detail ---------------- */

  function renderBuildDetail() {
    const root = $("#build-detail");
    if (!root) return;
    /* The build script wrote the whole page; only the old ?b= shell needs us. */
    if (root.hasAttribute("data-static")) return;

    const id = detailId("b", "build");
    const b = BUILDS.find((x) => x.id === id);

    if (!b) {
      root.innerHTML =
        '<div class="wrap section"><div class="empty"><h1>Build not found</h1><p>That build is not in Meta Moo. <a href="builds.html">Browse all builds</a>.</p></div></div>';
      return;
    }

    /* The chronicle that was played on this build, if one exists. */
    const run = CHRONICLES.find((c) => c.build === b.id);

    document.title = buildPageTitle(b.name);
    const accent = ACCENTS[b.class];

    const skillRows = b.skills
      .map(
        (s) =>
          "<tr><td>" + esc(s.name) + "</td><td>" + esc(s.pts) + "</td><td>" + esc(s.note) + "</td></tr>"
      )
      .join("");

    const levelRows = (b.levels || [])
      .map(
        (r) =>
          "<tr><td>" + esc(r.band) + "</td><td>" + esc(r.skills) + "</td><td>" + esc(r.stats) + "</td><td>" + esc(r.gear) + "</td></tr>"
      )
      .join("");

    const tierBlock = (label, note, items) =>
      '<div class="gear-tier"><h3>' + label + '</h3><p class="tier-note">' + note + "</p><ul>" +
      items.map((i) => "<li>" + esc(i) + "</li>").join("") +
      "</ul></div>";

    root.innerHTML =
      '<section class="detail-hero"><div class="wrap">' +
      '<p class="breadcrumb"><a href="builds.html">Builds</a><span>/</span>' + esc(b.class) + "</p>" +
      '<figure class="detail-art"><img src="' + artFor(b) + '" alt="' + esc(b.class) + ' illustration" width="880" height="1184"></figure>' +
      '<span class="class-tag" style="--accent:' + accent + '">' + esc(b.class) + " · " + esc(b.archetype) + "</span>" +
      "<h1>" + esc(b.name) + "</h1>" +
      '<p class="lead">' + esc(b.summary) + "</p>" +
      '<div class="detail-meta">' +
      b.damage.map((d) => '<span class="chip" data-dmg="' + esc(d) + '">' + esc(d) + " damage</span>").join("") +
      '<span class="chip">' + esc(gearLabel(b.gearNeed)) + "</span>" +
      '<span class="chip">Power ' + b.power + "/5</span>" +
      '<span class="chip chip-solo">Solo ' + b.solo.rating + "/5</span>" +
      '<span class="chip">' + esc(onlineLabel(b.onlineBy)) + "</span>" +
      "</div>" +
      "</div></section>" +
      '<div class="wrap"><div class="detail-grid"><div>' +
      '<div class="detail-block"><h2>Overview</h2><p>' + esc(b.overview) + "</p></div>" +
      '<div class="detail-block"><h2>Skill plan</h2><div class="table-wrap" tabindex="0"><table class="skill-table"><thead><tr><th>Skill</th><th>Points</th><th>Why</th></tr></thead><tbody>' +
      skillRows + "</tbody></table></div></div>" +
      (levelRows
        ? '<div class="detail-block"><h2>Level by level</h2>' +
          '<p class="tier-lede">Every level gives one skill point and five stat points, plus the quest skill points. The skill column spends them in the order the plan above sets out. The gear column is the tier you should be wearing in that band.</p>' +
          '<div class="table-wrap" tabindex="0"><table class="skill-table level-table"><thead><tr><th>Levels</th><th>Skill points</th><th>Stat points</th><th>Gear</th></tr></thead><tbody>' +
          levelRows + "</tbody></table></div></div>"
        : "") +
      '<div class="detail-block"><h2>Gear by tier</h2>' +
      '<p class="tier-lede">Minimal is what the build needs to function. Medium is comfortable Hell farming. High is the finished character — the version you are working toward. <a href="guide.html?g=rune-farming">Where to farm the runes in each tier →</a></p>' +
      '<div class="gear-tiers">' +
      tierBlock("Minimal", "Functional. Enough to start farming.", b.gear.starter) +
      tierBlock("Medium", "Comfortable in Hell.", b.gear.mid) +
      tierBlock("High", "The finished character.", b.gear.endgame) +
      "</div></div>" +
      (b.farm && b.farm.length
        ? '<div class="detail-block"><h2>Where to farm it</h2>' +
          '<p class="tier-lede">Solo, the gear has to come from an area this build can clear. One area per tier, chosen for what this build does rather than for a drop table. The game level of every area is on <a href="metrics.html">Metrics</a>, and the drop rules are on <a href="guide.html?g=drop-locations">Drop locations</a>.</p>' +
          '<div class="table-wrap" tabindex="0"><table class="data farm-table"><thead><tr><th>Tier</th><th>Area</th><th>Why this one</th></tr></thead><tbody>' +
          b.farm
            .map(
              (row) =>
                "<tr><td>" +
                esc({ starter: "Minimal", mid: "Medium", endgame: "High" }[row.tier] || row.tier) +
                "</td><td>" +
                esc(row.area) +
                "</td><td>" +
                esc(row.why) +
                "</td></tr>"
            )
            .join("") +
          "</tbody></table></div></div>"
        : "") +
      '<div class="detail-block"><h2>How to play it</h2><ol class="steps">' +
      b.playstyle.map((s) => "<li>" + esc(s) + "</li>").join("") +
      "</ol></div>" +
      '<div class="detail-block"><h2>Strengths &amp; weaknesses</h2><div class="pros-cons">' +
      '<div><h3>Strengths</h3><ul class="plain-list plus">' + b.pros.map((p) => "<li>" + esc(p) + "</li>").join("") + "</ul></div>" +
      '<div><h3>Weaknesses</h3><ul class="plain-list minus">' + b.cons.map((p) => "<li>" + esc(p) + "</li>").join("") + "</ul></div>" +
      "</div></div>" +
      "</div>" +
      '<aside><div class="panel panel-stack"><h3>Plan it</h3>' +
      '<p class="muted" style="margin:0 0 14px">Take this build into the planner: spend the 505 stat points against the real class values and tick off the gear as you find it.</p>' +
      '<a class="btn btn-sm" href="build-planner.html#c=' + encodeURIComponent(b.class) + '&amp;b=' + b.id + '">Open the build planner</a></div>' +
      '<div class="panel panel-stack"><h3>Solo &amp; early game</h3>' +
      '<div class="stat-row"><span>Comes online</span><strong>Level ' + b.onlineBy + "</strong></div>" +
      '<div class="stat-row"><span>Solo self-found</span><strong>' + b.solo.rating + " / 5</strong></div>" +
      '<p class="muted" style="margin:14px 0 0">' + esc(b.solo.note) + "</p></div>" +
      (run
        ? '<div class="panel panel-stack run-panel"><span class="hub-label">The run behind it</span>' +
          '<p class="muted" style="margin:10px 0 12px">' + esc(run.character) + " played this build through " + esc(run.era) + ".</p>" +
          '<p class="run-quote">\u201C' + esc(run.quote) + '\u201D</p>' +
          '<p style="margin:14px 0 0"><a class="head-action" href="chronicle.html?id=' + run.id + '">Read ' + esc(run.title) + " →</a></p></div>"
        : "") +
      '<div class="panel panel-stack"><h3>Stat points</h3><p class="muted">' + esc(b.stats.plan) + "</p>" +
      '<div class="stat-row"><span>Note</span><strong>' + esc(b.stats.note) + "</strong></div></div>" +
      '<div class="panel panel-stack"><h3>Breakpoints</h3>' +
      b.breakpoints
        .map((bp) => '<div class="stat-row"><span>' + esc(bp.label) + "</span><strong>" + esc(bp.value) + "</strong></div>")
        .join("") +
      "</div>" +
      (b.sunder
        ? '<div class="panel panel-stack"><h3>Sunder charm</h3>' +
          '<div class="stat-row"><span>Charm</span><strong>' + esc(b.sunder.charm) + "</strong></div>" +
          '<p class="muted" style="margin:14px 0 0">' + esc(b.sunder.why) + "</p>" +
          '<p class="muted" style="margin:12px 0 0"><a href="guide.html?g=sunders">How a sunder works →</a></p></div>'
        : "") +
      '<div class="panel panel-stack"><h3>Field notes</h3><ul class="plain-list">' +
      b.tips.map((t) => "<li>" + esc(t) + "</li>").join("") +
      "</ul></div>" +
      "</aside></div></div>";
  }

  /* ---------------- guides ---------------- */

  /* Guides that belong in the endgame section rather than the road there. */
  const ENDGAME_GUIDES = ["ubers", "magic-find", "rune-farming", "sunders", "crafting", "diablo-clone"];

  function renderGuidesIndex() {
    const list = $("#guide-list");
    if (!list) return;
    /* The build script wrote both lists; there is no data.js on this page. */
    if (list.hasAttribute("data-static")) return;

    const item = (g) =>
      '<article class="guide-item">' +
      '<span class="cat">' + esc(g.category) + "</span>" +
      "<div><h3><a href=\"guide.html?g=" + g.id + '">' + esc(g.title) + "</a></h3><p>" + esc(g.summary) + "</p></div>" +
      '<span class="time">' + g.readTime + " min read</span>" +
      "</article>";

    const endgame = $("#endgame-list");
    if (endgame) {
      endgame.innerHTML = ENDGAME_GUIDES.map((id) => GUIDES.find((g) => g.id === id))
        .filter(Boolean)
        .map(item)
        .join("");
      list.innerHTML = GUIDES.filter((g) => ENDGAME_GUIDES.indexOf(g.id) === -1).map(item).join("");
    } else {
      list.innerHTML = GUIDES.map(item).join("");
    }
  }

  /* Guide banners reuse the two atmospheric illustrations by category. */
  const GUIDE_ART = {
    Progression: "assets/img/hero-party.jpg",
    Mechanics: "assets/img/hero-party.jpg",
    Gear: "assets/img/hero-party.jpg",
    "Solo play": "assets/img/hero-party.jpg",
    Farming: "assets/img/pasture.jpg",
    Endgame: "assets/img/pasture.jpg",
  };

  function guideArt(g) {
    return (g && g.art) || GUIDE_ART[g && g.category] || "";
  }

  function renderGuideDetail() {
    const root = $("#guide-detail");
    if (!root) return;
    if (root.hasAttribute("data-static")) return;
    const id = detailId("g", "guide");
    const g = GUIDES.find((x) => x.id === id);

    if (!g) {
      root.innerHTML =
        '<div class="wrap"><div class="article"><div class="empty">That guide is not in Meta Moo. <a href="guides.html">Browse the guides</a>.</div></div></div>';
      return;
    }

    document.title = titleWithin(g.title, [" (D2R) Guide", " (D2R)"]);
    root.innerHTML =
      '<div class="wrap"><article class="article">' +
      '<p class="breadcrumb"><a href="guides.html">Guides</a><span>/</span>' + esc(g.category) + "</p>" +
      "<h1>" + esc(g.title) + "</h1>" +
      '<p class="lead">' + esc(g.summary) + "</p>" +
      '<p class="muted mono">' + esc(g.category) + " · " + g.readTime + " minute read</p>" +
      '<figure class="guide-art"><img src="' + guideArt(g) + '" alt="' + esc(g.category) + ' illustration" width="1392" height="752"></figure>' +
      g.body +
      "</article></div>";
  }

  /* ---------------- chronicles ---------------- */

  function renderChroniclesIndex() {
    const grid = $("#chronicle-grid");
    if (!grid) return;
    /* The build script wrote the cards; there is no data.js on this page. */
    if (grid.hasAttribute("data-static")) return;
    grid.innerHTML = CHRONICLES.map(chronicleCard).join("");
  }

  /* The prompts ride along as JSON, so the hub can draw a scene without
     loading the data file. The old ?b= shells still have CHRONICLE_PROMPTS. */
  function chroniclePrompts() {
    if (typeof CHRONICLE_PROMPTS !== "undefined") return CHRONICLE_PROMPTS;
    const block = document.getElementById("chronicle-prompts");
    if (!block) return {};
    try {
      return JSON.parse(block.textContent);
    } catch (e) {
      return {};
    }
  }

  function renderChronicleDetail() {
    const root = $("#chronicle-detail");
    if (!root) return;
    if (root.hasAttribute("data-static")) return;

    const id = detailId("id", "chronicle");
    const c = CHRONICLES.find((x) => x.id === id);

    if (!c) {
      root.innerHTML =
        '<div class="wrap section"><div class="empty">That chronicle is not here. <a href="chronicles.html">Read the others</a>.</div></div>';
      return;
    }

    const b = BUILDS.find((x) => x.id === c.build);
    document.title = titleWithin(c.title, [" — D2R Chronicle", ""]);

    const sheet = c.sheet
      .map((row) => "<div><dt>" + esc(row[0]) + "</dt><dd>" + esc(row[1]) + "</dd></div>")
      .join("");

    const chapters = c.chapters
      .map((ch) => '<section class="chapter"><h2>' + esc(ch.title) + "</h2>" + ch.body + "</section>")
      .join("");

    const others = CHRONICLES.filter((x) => x.id !== c.id)
      .map((x) => '<a class="guide-mini" href="chronicle.html?id=' + x.id + '"><span class="cat">' + esc(x.character) + " · " + esc(x.className) + "</span><strong>" + esc(x.title) + "</strong></a>")
      .join("");

    root.innerHTML =
      '<section class="page-head"><div class="wrap">' +
      '<p class="breadcrumb"><a href="chronicles.html">Chronicles</a><span>/</span>' + esc(c.className) + "</p>" +
      '<figure class="chronicle-art"><img src="' + artFor(b || { class: c.className }) + '" alt="' + esc(c.className) + ' illustration" width="880" height="1184"></figure>' +
      '<p class="eyebrow">Diablo II: Resurrected · Chronicle</p>' +
      "<h1>" + esc(c.title) + "</h1>" +
      '<p class="lead">' + esc(c.tagline) + "</p>" +
      '<dl class="sheet">' + sheet + "</dl>" +
      "</div></section>" +
      '<div class="wrap"><div class="chronicle-layout">' +
      '<article class="prose">' +
      '<blockquote class="epigraph">\u201C' + esc(c.quote) + '\u201D</blockquote>' +
      chapters +
      '<div class="chronicle-closing">' + c.closing + "</div>" +
      '<p class="muted" style="margin-top:34px">' +
      (b ? '<a class="head-action" href="build.html?b=' + b.id + '">Play the ' + esc(b.name) + " build →</a>" : "") +
      '<a class="head-action" href="chronicles.html" style="margin-left:18px">All chronicles →</a></p>' +
      "</article>" +
      "<aside>" +
      '<div class="panel panel-stack"><h3>Character</h3>' +
      '<div class="stat-row"><span>Name</span><strong>' + esc(c.character) + "</strong></div>" +
      '<div class="stat-row"><span>Class</span><strong>' + esc(c.className) + "</strong></div>" +
      '<div class="stat-row"><span>Run</span><strong>' + esc(c.era) + "</strong></div>" +
      (b ? '<p class="muted" style="margin:14px 0 0">Told as a ' + esc(b.name) + ".</p>" : "") +
      "</div>" +
      '<div class="panel panel-stack"><h3>Write your own</h3><ul class="plain-list">' +
      "<li>Write in first person, years after the run — let the character know how it ends.</li>" +
      "<li>Keep one concrete detail per entry: a rune, a name, a doorway.</li>" +
      "<li>End on a cost, not a victory.</li>" +
      "</ul>" +
      '<p style="margin:14px 0 0"><a class="head-action" href="chronicles.html#prompt-stage">Draw a scene →</a></p>' +
      "</div>" +
      '<div class="panel panel-stack"><h3>Other chronicles</h3>' + others + "</div>" +
      "</aside></div></div>";
  }

  function initPrompt() {
    const stage = $("#prompt-stage");
    const out = $("#prompt-out");
    const btn = $("#prompt-draw");
    if (!stage || !out || !btn) return;

    const levels = { early: 14, mid: 48, late: 88 };

    function draw() {
      const list = chroniclePrompts()[stage.value] || [];
      if (!list.length) return;
      const pick = list[Math.floor(Math.random() * list.length)];
      out.innerHTML =
        esc(pick.replace("{level}", levels[stage.value] || 1)) +
        "<small>Write the entry in the character's voice, then keep it.</small>";
    }

    btn.addEventListener("click", draw);
    stage.addEventListener("change", draw);
    draw();
  }

  /* ---------------- skill tree builder ---------------- */

  const SKILL_MAX = 20;
  const SKILL_BUDGET = 110;

  function skillTreeFor(cls) {
    const raw = SKILL_TREES[cls];
    if (!raw) return null;
    const map = {};
    raw.skills.forEach((row) => {
      map[row[0]] = { name: row[0], tree: row[1], row: row[2], col: row[3], level: row[4], pre: row[5] };
    });
    return { cls: cls, trees: raw.trees, map: map, list: Object.keys(map).map((k) => map[k]) };
  }

  /* Set by renderSkillTree so the save-file loader can drive the builder. */
  let plannerApply = null;

  /* How much of a Meta Moo build's recommended spread a real character already has. */
  function buildMatches(cls, ranks) {
    const scored = BUILDS.filter((b) => b.class === cls).map((b) => {
      let want = 0;
      let got = 0;
      const missing = [];
      b.skills.forEach((s) => {
        const names = String(s.name)
          .split("/")
          .map((n) => n.trim())
          .filter(Boolean);
        const need = parseInt((String(s.pts).match(/\d+/) || ["1"])[0], 10);
        const have = names.reduce((best, n) => Math.max(best, ranks[n] || 0), 0);
        want += need;
        got += Math.min(have, need);
        if (have < need) missing.push(names[0] + (have ? " " + have + "/" + need : ""));
      });
      return { build: b, pct: want ? Math.round((got / want) * 100) : 0, missing: missing };
    });
    return scored.sort((a, b) => b.pct - a.pct);
  }

  function initCharacterLoader() {
    const drop = $("#char-drop");
    const input = $("#d2s-file");
    const out = $("#char-result");
    if (!drop || !input || !out || typeof D2S === "undefined" || !plannerApply) return;

    let current = null;

    function fact(label, value) {
      return "<div><span>" + esc(label) + "</span><strong>" + esc(value) + "</strong></div>";
    }

    function fail(message) {
      current = null;
      out.hidden = false;
      out.innerHTML = '<p class="char-error">' + esc(message) + "</p>";
    }

    function render(client, filename) {
      const label = client.name || String(filename || "").replace(/\.d2s$/i, "") || "Unnamed";
      const ranks = {};
      Object.keys(client.skills).forEach((slot) => {
        const name = (SKILL_SLOTS[client.className] || [])[Number(slot)];
        if (name) ranks[name] = client.skills[slot];
      });
      const matches = buildMatches(client.className, ranks).slice(0, 3);
      const best = matches[0];
      out.innerHTML =
        '<div class="char-facts">' +
        fact("Character", label) +
        fact("Class", client.className) +
        fact("Level", client.level ? String(client.level) : "unknown") +
        fact("Hard points", client.spent + " in " + Object.keys(client.skills).length + " skills") +
        fact("Save version", client.versionLabel) +
        "</div>" +
        (best
          ? '<div class="char-matches"><p class="char-match-meta">Closest Meta Moo builds, by how much of the recommended spread you already have:</p>' +
            matches
              .map(
                (m) =>
                  '<div class="char-match"><span>' + esc(m.build.name) + "</span>" +
                  '<span class="char-match-bar" aria-hidden="true"><i style="width:' + m.pct + '%"></i></span>' +
                  '<span class="char-match-meta">' + m.pct + "%" +
                  (m.missing.length ? " - needs " + esc(m.missing.slice(0, 3).join(", ")) : " - complete") +
                  "</span></div>"
              )
              .join("") +
            "</div>"
          : '<p class="char-match-meta">Meta Moo has no ' + esc(client.className) + " build yet, so there is nothing to compare this character against.</p>") +
        '<div class="char-actions">' +
        '<button class="btn btn-sm" type="button" id="char-apply">Load into the builder</button>' +
        '<button class="btn btn-sm btn-ghost" type="button" id="char-clear">Clear</button>' +
        "</div>" +
        (client.confirmed
          ? ""
          : '<p class="char-note">The skill block was found without its usual end marker, so check the numbers before trusting them.</p>');
      out.hidden = false;
      current = client;
    }

    function readFile(file) {
      if (!file) return;
      if (!/\.d2s$/i.test(file.name || "")) {
        fail("That is not a .d2s file. Character saves end in .d2s.");
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        try {
          render(D2S.parse(reader.result, { name: String(file.name || "").replace(/\.d2s$/i, "") }), file.name);
        } catch (error) {
          fail(error.userMessage || error.message || "That file could not be read.");
        }
      };
      reader.onerror = () => fail("The browser could not read that file.");
      reader.readAsArrayBuffer(file);
    }

    input.addEventListener("change", () => readFile(input.files && input.files[0]));

    ["dragenter", "dragover"].forEach((type) =>
      drop.addEventListener(type, (e) => {
        e.preventDefault();
        drop.classList.add("is-over");
      })
    );
    ["dragleave", "drop"].forEach((type) =>
      drop.addEventListener(type, () => drop.classList.remove("is-over"))
    );
    drop.addEventListener("drop", (e) => {
      e.preventDefault();
      readFile(e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]);
    });
    drop.addEventListener("click", () => input.click());
    drop.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      input.click();
    });

    out.addEventListener("click", (e) => {
      if (e.target.closest("#char-apply") && current) {
        plannerApply(current);
        return;
      }
      if (e.target.closest("#char-clear")) {
        current = null;
        out.innerHTML = "";
        out.hidden = true;
      }
    });
  }

  function renderSkillTree() {
    const root = $("#skill-planner");
    if (!root) return;

    const classes = Object.keys(SKILL_TREES);
    let cls = classes[0];
    let data = skillTreeFor(cls);
    let ranks = {};
    let mode = "add";
    let selected = null;
    let hovered = null;
    let message = "";
    let focusSkill = null;

    function rank(name) {
      return ranks[name] || 0;
    }

    function total() {
      return data.list.reduce((sum, s) => sum + rank(s.name), 0);
    }

    function treePoints(i) {
      return data.list.reduce((sum, s) => (s.tree === i ? sum + rank(s.name) : sum), 0);
    }

    function prereqsMet(s) {
      return s.pre.every((p) => rank(p) > 0);
    }

    /* Synergies for this class, from assets/js/synergies.js (the game's tables). */
    function synergyTable() {
      return (typeof SKILL_SYNERGIES !== "undefined" && SKILL_SYNERGIES[cls]) || {};
    }

    function boosters(name) {
      return synergyTable()[name] || [];
    }

    function boosts(name) {
      const out = [];
      const table = synergyTable();
      Object.keys(table).forEach((target) => {
        table[target].forEach((link) => {
          if (link.from === name) out.push({ target: target, per: link.per, kind: link.kind });
        });
      });
      return out;
    }

    function buildsUsing(name) {
      return BUILDS.filter((b) => (b.skills || []).some((s) => s.name === name));
    }

    function perLabel(per, kind) {
      return "+" + per + "% " + (kind === "length" ? "duration" : "damage") + " per point";
    }

    function detailHtml() {
      const name = hovered || selected;
      const s = name ? data.map[name] : null;
      if (!s) {
        return '<p class="inspector-empty">Pick a skill to see what points in it do, which skills boost it and which builds spend on it.</p>';
      }
      const r = rank(s.name);
      const from = boosters(s.name);
      const to = boosts(s.name);
      const builds = buildsUsing(s.name);

      const totals = {};
      from.forEach((link) => {
        totals[link.kind] = (totals[link.kind] || 0) + link.per * rank(link.from);
      });
      const totalLine = Object.keys(totals).length
        ? Object.keys(totals)
            .map((kind) => "+" + totals[kind] + "% " + (kind === "length" ? "duration" : "damage"))
            .join(" and ")
        : "none yet";

      const gaps = typeof SKILL_SYNERGY_GAPS !== "undefined" ? SKILL_SYNERGY_GAPS : [];
      const gap = gaps.indexOf(cls + "|" + s.name) !== -1;
      const fromRows = from.length
        ? '<ul class="syn-list">' +
          from
            .map((link) => {
              const have = rank(link.from);
              return (
                '<li><span class="syn-skill">' + esc(link.from) + "</span>" +
                '<span class="syn-per">' + perLabel(link.per, link.kind) + "</span>" +
                '<span class="syn-now"' + (have ? "" : ' data-zero="1"') + ">" + have + " pts · +" + link.per * have + "%</span></li>"
              );
            })
            .join("") +
          "</ul>"
        : gap
          ? '<p class="syn-none">This skill has a synergy line the site does not read yet, so treat the total below as incomplete.</p>'
          : '<p class="syn-none">The skill table lists no synergy links for this skill.</p>';

      const toRows = to.length
        ? '<ul class="syn-list">' +
          to
            .map(
              (link) =>
                '<li><span class="syn-skill">' + esc(link.target) + "</span>" +
                '<span class="syn-per">' + perLabel(link.per, link.kind) + "</span>" +
                '<span class="syn-now"' + (r ? "" : ' data-zero="1"') + ">your " + r + " pts · +" + link.per * r + "%</span></li>"
            )
            .join("") +
          "</ul>"
        : '<p class="syn-none">No other skill reads this one.</p>';

      const missing = s.pre.filter((p) => rank(p) === 0);
      const finish = SKILL_MAX - r;
      const buildRows = builds.length
        ? '<ul class="syn-list">' +
          builds
            .slice(0, 6)
            .map(
              (b) =>
                '<li><a class="syn-skill" href="build.html?b=' + encodeURIComponent(b.id) + '">' + esc(b.name) + "</a>" +
                '<span class="syn-now">' + esc(b.class) + "</span></li>"
            )
            .join("") +
          "</ul>"
        : '<p class="syn-none">No Meta Moo build spends on this skill.</p>';

      const finishRow =
        '<li><span class="syn-skill">This skill</span>' +
        '<span class="syn-per">' + r + ' of ' + SKILL_MAX + '</span>' +
        '<span class="syn-now">' + (finish ? finish + ' to go' : 'maxed') + '</span></li>' +
        (missing.length
          ? '<li><span class="syn-skill">Prerequisites</span><span class="syn-per">' +
            esc(missing.join(', ')) +
            '</span><span class="syn-now" data-zero="1">1 each</span></li>'
          : '');

      return (
        '<div class="skill-detail-grid">' +
        '<div class="skill-detail-col"><h4>Boosted by</h4>' + fromRows +
        '<p class="syn-total">Your hard points give <strong>' + totalLine +
        '</strong>. Only hard points count, so +skills from gear do not add to this.</p></div>' +
        '<div class="skill-detail-col"><h4>Points here boost</h4>' + toRows +
        (to.length ? '<p class="syn-total">Each point here lifts them all at once.</p>' : '') +
        '</div>' +
        '<div class="skill-detail-col"><h4>To finish it</h4><ul class="syn-list">' + finishRow +
        '</ul><h4>In the builds</h4>' + buildRows + '</div>' +
        '</div>'
      );
    }

    function stored(name) {
      try {
        return JSON.parse(localStorage.getItem("hcodex.skills." + name) || "{}") || {};
      } catch (e) {
        return {};
      }
    }

    function persist() {
      try {
        localStorage.setItem("hcodex.skills." + cls, JSON.stringify(ranks));
      } catch (e) {
        /* storage is optional */
      }
    }

    /* Rebuild a plan from stored or shared data: legal prerequisites only, 20 per skill, 110 total. */
    function sanitize(raw) {
      const clean = {};
      const pending = {};
      let left = SKILL_BUDGET;
      data.list.forEach((s) => {
        const value = Math.floor(Number(raw[s.name]) || 0);
        if (value > 0) pending[s.name] = Math.min(SKILL_MAX, value);
      });
      let progressed = true;
      while (progressed) {
        progressed = false;
        data.list.forEach((s) => {
          if (!pending[s.name] || clean[s.name]) return;
          if (!s.pre.every((p) => clean[p] > 0)) return;
          const give = Math.min(pending[s.name], SKILL_MAX, left);
          if (give <= 0) return;
          clean[s.name] = give;
          left -= give;
          progressed = true;
        });
      }
      return clean;
    }

    function readUrl() {
      const params = new URLSearchParams(location.hash.replace(/^#/, ""));
      const fromUrl = {};
      (params.get("s") || "").split("|").forEach((pair) => {
        const cut = pair.lastIndexOf(":");
        if (cut <= 0) return;
        const value = parseInt(pair.slice(cut + 1), 10);
        if (value > 0) fromUrl[pair.slice(0, cut)] = value;
      });
      return { cls: params.get("c"), ranks: fromUrl };
    }

    function writeUrl() {
      const params = new URLSearchParams();
      params.set("c", cls);
      const parts = data.list.filter((s) => rank(s.name) > 0).map((s) => s.name + ":" + rank(s.name));
      if (parts.length) params.set("s", parts.join("|"));
      try {
        history.replaceState(null, "", "#" + params.toString());
      } catch (e) {
        /* the plan still works without a readable URL */
      }
    }

    function setMessage(text) {
      message = text;
      const el = $("#planner-msg");
      if (!el) return;
      el.textContent = text;
      el.hidden = !text;
    }

    function inspectorHtml() {
      const name = hovered || selected;
      const s = name ? data.map[name] : null;
      if (!s) {
        return '<p class="inspector-empty">Hover or focus a skill to inspect it; click to invest a point. Gold is invested, dashed is locked behind prerequisites.</p>';
      }
      const r = rank(s.name);
      let preHtml;
      if (!s.pre.length) {
        preHtml = '<span class="inspector-label">Prerequisites</span><span>none</span>';
      } else {
        preHtml =
          '<span class="inspector-label">Prerequisites</span>' +
          s.pre
            .map(
              (p) =>
                '<span class="' + (rank(p) > 0 ? "ok" : "no") + '">' + esc(p) + (rank(p) > 0 ? " ✓" : " ✕") + "</span>"
            )
            .join("");
      }
      return (
        '<span class="inspector-name">' + esc(s.name) + "</span>" +
        '<span class="inspector-meta">' + esc(data.trees[s.tree]) + " · level " + s.level + " · " + r + " / " + SKILL_MAX + " points</span>" +
        '<span class="inspector-prereqs">' + preHtml + "</span>"
      );
    }

    function paintInfo() {
      const info = $("#skill-inspector");
      if (info) info.innerHTML = inspectorHtml();
      const detail = $("#skill-detail");
      if (detail) detail.innerHTML = detailHtml();
    }

    function nodeHtml(s) {
      const r = rank(s.name);
      const locked = !prereqsMet(s);
      const missed = s.pre.filter((p) => rank(p) === 0);
      let label = s.name + " — " + r + " of " + SKILL_MAX + " points, requires level " + s.level;
      if (locked && missed.length) label += ", needs " + missed.join(" and ");
      if (r >= SKILL_MAX) label += ", maxed";
      const cls2 = ["skill-node"];
      if (r > 0) cls2.push("is-on");
      if (r >= SKILL_MAX) cls2.push("is-max");
      if (locked) cls2.push("is-locked");
      if (selected === s.name) cls2.push("is-selected");
      return (
        '<button class="' + cls2.join(" ") + '" type="button" data-skill="' + esc(s.name) + '" ' +
        'style="grid-row:' + (s.row + 1) + ";grid-column:" + (s.col + 1) + '" ' +
        'aria-label="' + esc(label) + '" title="' + esc(label) + '">' +
        '<span class="node-lvl">L' + s.level + "</span>" +
        '<span class="node-rank">' + r + "/" + SKILL_MAX + "</span>" +
        '<span class="node-name">' + esc(s.name) + "</span>" +
        "</button>"
      );
    }

    function treeHtml(i) {
      const nodes = data.list.filter((s) => s.tree === i).map(nodeHtml).join("");
      const pts = treePoints(i);
      return (
        '<section class="skill-tree panel">' +
        '<header class="tree-head"><h3>' + esc(data.trees[i]) + '</h3><span class="tree-points">' + pts +
        (pts === 1 ? " point" : " points") + "</span></header>" +
        '<div class="tree-nodes">' + nodes + "</div></section>"
      );
    }

    function draw() {
      const spent = total();
      const left = SKILL_BUDGET - spent;
      root.innerHTML =
        '<div class="planner-top panel">' +
        '<div class="planner-classes" role="group" aria-label="Class">' +
        classes
          .map(
            (c) =>
              '<button class="filter-btn" type="button" data-cls="' + esc(c) + '" aria-pressed="' + (c === cls) + '">' + esc(c) + "</button>"
          )
          .join("") +
        "</div>" +
        '<div class="planner-controls">' +
        '<div class="mode-toggle" role="group" aria-label="Point mode">' +
        '<button class="filter-btn" type="button" data-mode="add" aria-pressed="' + (mode === "add") + '">Add points</button>' +
        '<button class="filter-btn" type="button" data-mode="remove" aria-pressed="' + (mode === "remove") + '">Remove</button>' +
        "</div>" +
        '<button class="btn btn-sm" type="button" id="planner-share">Copy link</button>' +
        '<button class="btn btn-sm btn-ghost" type="button" id="planner-reset">Reset</button>' +
        "</div>" +
        '<div class="budget">' +
        '<div><span>Spent</span><strong>' + spent + " / " + SKILL_BUDGET + "</strong></div>" +
        '<div><span>Remaining</span><strong>' + left + "</strong></div>" +
        '<div class="budget-bar" aria-hidden="true"><i style="width:' + Math.round((spent / SKILL_BUDGET) * 100) + '%"></i></div>' +
        "</div>" +
        '<p class="planner-msg" id="planner-msg"' + (message ? "" : " hidden") + ">" + esc(message) + "</p>" +
        '<div class="share-out" id="share-out" hidden><input id="share-url" type="text" readonly aria-label="Link to this plan"><button class="filter-btn" type="button" id="share-select">Select</button></div>' +
        "</div>" +
        '<div class="skill-inspector" id="skill-inspector">' + inspectorHtml() + "</div>" +
        '<div class="skill-detail" id="skill-detail">' + detailHtml() + "</div>" +
        '<div class="tree-grid">' + [0, 1, 2].map(treeHtml).join("") + "</div>" +
        '<div class="skill-legend">' +
        '<span><i class="k-on"></i>Invested</span>' +
        '<span><i class="k-max"></i>Maxed at 20</span>' +
        '<span><i class="k-locked"></i>Locked by prerequisites</span>' +
        '<span>Rows are level tiers: 1, 6, 12, 18, 24, 30.</span>' +
        "</div>";

      if (focusSkill) {
        const btn = root.querySelector('.skill-node[data-skill="' + focusSkill + '"]');
        if (btn) btn.focus({ preventScroll: true });
        focusSkill = null;
      }
    }

    function commit() {
      persist();
      writeUrl();
      draw();
    }

    function addPoint(s) {
      if (rank(s.name) >= SKILL_MAX) {
        setMessage(s.name + " is already at " + SKILL_MAX + ".");
        return;
      }
      if (total() >= SKILL_BUDGET) {
        setMessage("All " + SKILL_BUDGET + " points are spent — take a point back or reset.");
        return;
      }
      if (!prereqsMet(s)) {
        const missed = s.pre.filter((p) => rank(p) === 0);
        setMessage(s.name + " needs a point in " + missed.join(" and ") + " first.");
        return;
      }
      ranks[s.name] = rank(s.name) + 1;
      selected = s.name;
      message = "";
      commit();
    }

    function removePoint(s) {
      if (!rank(s.name)) {
        setMessage(s.name + " has no points to take back.");
        return;
      }
      const blocking = data.list.filter((d) => d.pre.indexOf(s.name) !== -1 && rank(d.name) > 0);
      if (blocking.length) {
        setMessage("Remove " + blocking.map((d) => d.name).join(", ") + " first — " + (blocking.length === 1 ? "it needs" : "they need") + " " + s.name + ".");
        return;
      }
      ranks[s.name] = rank(s.name) - 1;
      if (!ranks[s.name]) delete ranks[s.name];
      selected = s.name;
      message = "";
      commit();
    }

    function switchClass(next) {
      if (!SKILL_TREES[next] || next === cls) return;
      persist();
      cls = next;
      data = skillTreeFor(cls);
      ranks = sanitize(stored(cls));
      selected = null;
      hovered = null;
      message = "";
      writeUrl();
      draw();
    }

    function resetPlan() {
      if (!total()) {
        setMessage("There are no points to clear.");
        return;
      }
      if (!window.confirm("Clear all " + total() + " points for the " + cls + "?")) return;
      ranks = {};
      selected = null;
      hovered = null;
      message = "Points cleared.";
      commit();
    }

    function sharePlan() {
      writeUrl();
      const out = $("#share-out");
      const input = $("#share-url");
      if (out) out.hidden = false;
      if (input) input.value = location.href;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(location.href).then(
          () => setMessage("Link copied — it opens with this plan loaded."),
          () => setMessage("Copy the link below to share this plan.")
        );
      } else {
        setMessage("Copy the link below to share this plan.");
      }
    }

    const fromUrl = readUrl();
    if (fromUrl.cls && SKILL_TREES[fromUrl.cls]) {
      cls = fromUrl.cls;
      data = skillTreeFor(cls);
      ranks = sanitize(fromUrl.ranks);
    } else {
      ranks = sanitize(stored(cls));
    }

    root.addEventListener("click", (e) => {
      const chip = e.target.closest("[data-cls]");
      if (chip) {
        switchClass(chip.dataset.cls);
        return;
      }
      const modeBtn = e.target.closest("[data-mode]");
      if (modeBtn) {
        mode = modeBtn.dataset.mode;
        message = "";
        draw();
        return;
      }
      const node = e.target.closest("[data-skill]");
      if (node) {
        const s = data.map[node.dataset.skill];
        if (!s) return;
        selected = s.name;
        focusSkill = s.name;
        /* A refused point still changes what the panel shows. */
        paintInfo();
        if (mode === "remove") removePoint(s);
        else addPoint(s);
        return;
      }
      if (e.target.closest("#planner-reset")) {
        resetPlan();
        return;
      }
      if (e.target.closest("#planner-share")) {
        sharePlan();
        return;
      }
      if (e.target.closest("#share-select")) {
        const input = $("#share-url");
        if (input) input.select();
      }
    });

    root.addEventListener("mouseover", (e) => {
      const node = e.target.closest("[data-skill]");
      if (!node) return;
      hovered = node.dataset.skill;
      paintInfo();
    });

    root.addEventListener("focusin", (e) => {
      const node = e.target.closest("[data-skill]");
      if (!node) return;
      hovered = node.dataset.skill;
      paintInfo();
    });

    root.addEventListener("mouseleave", () => {
      hovered = null;
      paintInfo();
    });

    /* Take a parsed .d2s and make it the plan on screen. */
    function applyCharacter(client) {
      if (!SKILL_TREES[client.className] || !SKILL_SLOTS[client.className]) {
        setMessage("This reader does not know the " + client.className + " skill order yet.");
        return;
      }
      if (client.className !== cls) {
        persist();
        cls = client.className;
        data = skillTreeFor(cls);
      }
      const clean = {};
      let requested = 0;
      Object.keys(client.skills).forEach((slot) => {
        const name = SKILL_SLOTS[cls][Number(slot)];
        if (!name || !data.map[name]) return;
        clean[name] = Math.min(SKILL_MAX, client.skills[slot]);
        requested += clean[name];
      });
      ranks = sanitize(clean);
      selected = null;
      hovered = null;
      const placed = total();
      message = "Loaded " + (client.name || "the character") + " - " + placed + " hard points.";
      if (placed < requested) {
        message += " " + (requested - placed) + " more did not fit the tree rules and were left out.";
      }
      commit();
    }

    plannerApply = applyCharacter;
    initCharacterLoader();

    draw();
  }

  /* ---------------- build planner ---------------- */

  const STAT_BUDGET = 505; /* levels 2-99 at 5 each, plus the three stat quests */
  const STAT_KEYS = ["str", "dex", "vit", "energy"];
  const STAT_LABELS = { str: "Strength", dex: "Dexterity", vit: "Vitality", energy: "Energy" };

  function renderBuildPlanner() {
    const root = $("#build-planner");
    if (!root) return;

    const classes = Object.keys(CLASS_STATS);
    let cls = "Paladin";
    let buildId = "";
    let spent = { str: 0, dex: 0, vit: 0, energy: 0 };
    let gear = {};
    let message = "";

    function clean(raw) {
      const out = { str: 0, dex: 0, vit: 0, energy: 0 };
      let left = STAT_BUDGET;
      STAT_KEYS.forEach((k) => {
        const want = Math.max(0, Math.floor(Number(raw && raw[k]) || 0));
        out[k] = Math.min(want, left);
        left -= out[k];
      });
      return out;
    }

    function used() {
      return STAT_KEYS.reduce((sum, k) => sum + spent[k], 0);
    }
    function remaining() {
      return STAT_BUDGET - used();
    }
    function statsFor() {
      return CLASS_STATS[cls];
    }
    function total(k) {
      return statsFor()[k] + spent[k];
    }
    function life99() {
      const s = statsFor();
      return s.hpadd + s.vit + 98 * s.lifePerLevel + spent.vit * s.lifePerVit;
    }
    function mana99() {
      const s = statsFor();
      return s.energy + 98 * s.manaPerLevel + spent.energy * s.manaPerEnergy;
    }
    function build() {
      return BUILDS.find((b) => b.id === buildId && b.class === cls) || null;
    }

    function storeKey() {
      return "hcodex.stats." + cls;
    }
    function gearKey() {
      return "hcodex.gear." + cls + "." + (buildId || "free");
    }
    function read(key, fallback) {
      try {
        const value = JSON.parse(localStorage.getItem(key) || "null");
        return value || fallback;
      } catch (e) {
        return fallback;
      }
    }
    function persist() {
      try {
        localStorage.setItem(storeKey(), JSON.stringify(spent));
        localStorage.setItem(gearKey(), JSON.stringify(gear));
        localStorage.setItem("hcodex.planner.class", cls);
      } catch (e) {
        /* storage is optional */
      }
    }

    /* The export page takes the same state as the share link, as a clean URL. */
    function exportHref() {
      const params = new URLSearchParams();
      params.set("c", cls);
      if (buildId) params.set("b", buildId);
      if (used()) params.set("s", STAT_KEYS.map((k) => spent[k]).join(","));
      return "plan.html?" + params.toString();
    }

    function writeUrl() {
      const params = new URLSearchParams();
      params.set("c", cls);
      if (buildId) params.set("b", buildId);
      if (used()) params.set("s", STAT_KEYS.map((k) => spent[k]).join(","));
      try {
        history.replaceState(null, "", "#" + params.toString());
      } catch (e) {
        /* the plan still works without a readable URL */
      }
    }

    function setMessage(text) {
      message = text;
      const el = $("#bp-msg");
      if (!el) return;
      el.textContent = text;
      el.hidden = !text;
    }

    /* Starting state: the hash wins, then this browser's last plan for the class. */
    const fromHash = new URLSearchParams(location.hash.replace(/^#/, ""));
    const hashCls = fromHash.get("c");
    if (hashCls && CLASS_STATS[hashCls]) cls = hashCls;
    else {
      const remembered = read("hcodex.planner.class", "Paladin");
      if (CLASS_STATS[remembered]) cls = remembered;
    }
    buildId = fromHash.get("b") || "";
    if (!BUILDS.some((b) => b.id === buildId && b.class === cls)) buildId = "";
    const hashStats = fromHash.get("s");
    if (hashStats) {
      const parts = hashStats.split(",").map((n) => parseInt(n, 10) || 0);
      const raw = {};
      STAT_KEYS.forEach((k, i) => (raw[k] = parts[i] || 0));
      spent = clean(raw);
    } else {
      spent = clean(read(storeKey(), null));
    }
    gear = read(gearKey(), {});

    function statRow(k) {
      const s = statsFor();
      const perPoint =
        k === "vit"
          ? s.lifePerVit + " life each"
          : k === "energy"
          ? s.manaPerEnergy + " mana each"
          : k === "dex"
          ? "attack rating, block"
          : "gear requirements";
      return (
        '<div class="bp-row">' +
        '<label for="bp-' + k + '">' + STAT_LABELS[k] + "</label>" +
        '<span class="bp-base">' + s[k] + " base</span>" +
        '<span class="bp-stepper">' +
        '<button class="filter-btn" type="button" data-step="-5" data-stat="' + k + '" aria-label="Remove five ' + STAT_LABELS[k] + '">−5</button>' +
        '<input class="bp-input" id="bp-' + k + '" type="number" inputmode="numeric" min="0" max="' + STAT_BUDGET +
        '" step="1" value="' + spent[k] + '" data-stat="' + k + '" aria-label="' + STAT_LABELS[k] + ' points spent">' +
        '<button class="filter-btn" type="button" data-step="5" data-stat="' + k + '" aria-label="Add five ' + STAT_LABELS[k] + '">+5</button>' +
        "</span>" +
        '<span class="bp-total">' + total(k) + "<small>" + perPoint + "</small></span>" +
        "</div>"
      );
    }

    function gearGroup(b, key, label, gi) {
      const items = b.gear[key] || [];
      const ticked = items.filter((_, i) => gear[gi + ":" + i]).length;
      return (
        '<div class="bp-gear-group"><h3>' + label + " <span>" + ticked + " / " + items.length + "</span></h3><ul>" +
        items
          .map((item, i) => {
            const id = gi + ":" + i;
            return (
              '<li><label><input type="checkbox" data-gear="' + id + '"' + (gear[id] ? " checked" : "") +
              "><span>" + esc(item) + "</span></label></li>"
            );
          })
          .join("") +
        "</ul></div>"
      );
    }

    function asideHtml() {
      const b = build();
      const plan = read("hcodex.skills." + cls, {});
      const points = Object.keys(plan).reduce((sum, k) => sum + (Number(plan[k]) || 0), 0);
      const skills = Object.keys(plan).length;
      return (
        '<div class="panel panel-stack"><h3>Summary</h3>' +
        '<div class="stat-row"><span>Class</span><strong>' + esc(cls) + "</strong></div>" +
        '<div class="stat-row"><span>Level</span><strong>99</strong></div>' +
        '<div class="stat-row"><span class="stat-label">' + orbMark("life") + "Life before gear</span><strong>" + Math.round(life99()) + "</strong></div>" +
        '<div class="stat-row"><span class="stat-label">' + orbMark("mana") + "Mana before gear</span><strong>" + Math.round(mana99()) + "</strong></div>" +
        '<div class="stat-row"><span>Stat points left</span><strong>' + remaining() + "</strong></div>" +
        "</div>" +
        '<div class="panel panel-stack"><h3>Skill plan</h3>' +
        (points
          ? '<p class="muted" style="margin:0 0 12px">' + points + " points in " + skills + " skills, saved for the " + esc(cls) + " in this browser.</p>"
          : '<p class="muted" style="margin:0 0 12px">No skill plan saved for the ' + esc(cls) + " yet. The trees are the other half of the character.</p>") +
        '<p style="margin:0"><a class="head-action" href="skill-tree.html">Open the skill tree →</a></p></div>' +
        '<div class="panel panel-stack"><h3>Gear</h3>' +
        (b
          ? '<p class="muted" style="margin:0">The checklist is the ' + esc(b.name) + " build's three tiers. Tick what you already have and the counts on the left follow.</p>"
          : '<p class="muted" style="margin:0">Pick a build and its gear tiers become a checklist.</p>') +
        (b ? '<p style="margin:14px 0 0"><a class="head-action" href="build.html?b=' + b.id + '">Read the build →</a></p>' : "") +
        "</div>"
      );
    }

    function draw() {
      const b = build();
      const builds = BUILDS.filter((x) => x.class === cls);
      root.innerHTML =
        '<div class="bp-grid"><div class="bp-main">' +
        '<div class="panel bp-panel">' +
        '<div class="planner-classes" role="group" aria-label="Class">' +
        classes
          .map(
            (c) =>
              '<button class="filter-btn" type="button" data-cls="' + esc(c) + '" aria-pressed="' + (c === cls) + '">' + esc(c) + "</button>"
          )
          .join("") +
        "</div>" +
        '<label class="bp-select-label" for="bp-build">Compare against a Meta Moo build</label>' +
        '<select id="bp-build" class="bp-select"><option value="">Free plan — no build</option>' +
        builds.map((x) => '<option value="' + x.id + '"' + (x.id === buildId ? " selected" : "") + ">" + esc(x.name) + "</option>").join("") +
        "</select>" +
        (b ? '<p class="muted bp-ref"><strong>That build says:</strong> ' + esc(b.stats.plan) + "</p>" : "") +
        "</div>" +
        '<div class="panel bp-panel"><h3>Attributes</h3>' +
        '<div class="budget"><div><span>Spent</span><strong>' + used() + " / " + STAT_BUDGET + "</strong></div>" +
        '<div><span>Remaining</span><strong>' + remaining() + "</strong></div>" +
        '<div class="budget-bar" aria-hidden="true"><i style="width:' + Math.round((used() / STAT_BUDGET) * 100) + '%"></i></div></div>' +
        STAT_KEYS.map(statRow).join("") +
        '<p class="planner-msg" id="bp-msg"' + (message ? "" : " hidden") + ">" + esc(message) + "</p>" +
        '<div class="bp-actions"><button class="btn btn-sm" type="button" id="bp-share">Copy link</button>' +
        '<a class="btn btn-sm btn-ghost" id="bp-export" href="' + exportHref() + '">Export guide</a>' +
        '<button class="btn btn-sm btn-ghost" type="button" id="bp-reset">Reset points</button></div>' +
        '<p class="bp-hint">The export is the whole character as a document — skill plan, attributes, gear, breakpoints — as Markdown or a print-to-PDF.</p>' +
        '<div class="share-out" id="bp-share-out" hidden><input id="bp-share-url" type="text" readonly aria-label="Link to this plan"><button class="filter-btn" type="button" id="bp-select">Select</button></div>' +
        "</div>" +
        '<div class="panel bp-panel"><h3>Gear checklist</h3>' +
        (b
          ? '<div class="bp-gear">' +
            gearGroup(b, "starter", "Minimal", 0) +
            gearGroup(b, "mid", "Medium", 1) +
            gearGroup(b, "endgame", "High", 2) +
            "</div>"
          : '<p class="muted" style="margin:0">Choose a build above and its three gear tiers appear here as a checklist.</p>') +
        "</div>" +
        '</div><aside>' + asideHtml() + "</aside></div>";
    }

    function commit() {
      persist();
      writeUrl();
      draw();
    }

    function switchClass(next) {
      if (!CLASS_STATS[next] || next === cls) return;
      persist();
      cls = next;
      buildId = "";
      spent = clean(read(storeKey(), null));
      gear = read(gearKey(), {});
      message = "";
      commit();
    }

    /* Only the stat being edited is clamped; the others keep the points already in them. */
    function setStat(key, value) {
      const wanted = Math.max(0, Math.floor(Number(value) || 0));
      const free = Math.max(0, STAT_BUDGET - (used() - spent[key]));
      const applied = Math.min(wanted, free);
      spent = { str: spent.str, dex: spent.dex, vit: spent.vit, energy: spent.energy };
      spent[key] = applied;
      message =
        applied === wanted ? "" : "Only " + free + " points were free for " + STAT_LABELS[key] + ", so it stopped there.";
      commit();
    }

    function share() {
      writeUrl();
      const out = $("#bp-share-out");
      const input = $("#bp-share-url");
      if (out) out.hidden = false;
      if (input) input.value = location.href;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(location.href).then(
          () => setMessage("Link copied — it opens with this class, build and spread."),
          () => setMessage("Copy the link below to share this plan.")
        );
      } else {
        setMessage("Copy the link below to share this plan.");
      }
    }

    root.addEventListener("click", (e) => {
      const chip = e.target.closest("[data-cls]");
      if (chip) {
        switchClass(chip.dataset.cls);
        return;
      }
      const step = e.target.closest("[data-step]");
      if (step) {
        setStat(step.dataset.stat, spent[step.dataset.stat] + Number(step.dataset.step));
        return;
      }
      if (e.target.closest("#bp-reset")) {
        if (!used()) {
          setMessage("There are no points to clear.");
          return;
        }
        spent = { str: 0, dex: 0, vit: 0, energy: 0 };
        message = "Points cleared.";
        commit();
        return;
      }
      if (e.target.closest("#bp-share")) {
        share();
        return;
      }
      if (e.target.closest("#bp-select")) {
        const input = $("#bp-share-url");
        if (input) input.select();
      }
    });

    /* A pasted share link changes only the hash, so read it without a reload. */
    window.addEventListener("hashchange", () => {
      const params = new URLSearchParams(location.hash.replace(/^#/, ""));
      const nextCls = params.get("c");
      if (nextCls && CLASS_STATS[nextCls]) cls = nextCls;
      buildId = params.get("b") || "";
      if (!BUILDS.some((b) => b.id === buildId && b.class === cls)) buildId = "";
      const encoded = params.get("s");
      if (encoded) {
        const parts = encoded.split(",").map((n) => parseInt(n, 10) || 0);
        const raw = {};
        STAT_KEYS.forEach((k, i) => (raw[k] = parts[i] || 0));
        spent = clean(raw);
      }
      gear = read(gearKey(), {});
      message = "";
      draw();
    });

    root.addEventListener("change", (e) => {
      const input = e.target.closest("input[data-stat]");
      if (input) {
        setStat(input.dataset.stat, input.value);
        return;
      }
      const box = e.target.closest("input[data-gear]");
      if (box) {
        if (box.checked) gear[box.dataset.gear] = true;
        else delete gear[box.dataset.gear];
        persist();
        draw();
        return;
      }
      if (e.target.id === "bp-build") {
        buildId = e.target.value;
        gear = read(gearKey(), {});
        message = "";
        commit();
      }
    });

    draw();
  }

  /* ---------------- class starter path ---------------- */

  /* The card on a class path that a build id points at. The play styles and the
     class paths read the same CLASS_STARTERS data; this only finds the card. */
  function starterCard(buildId) {
    let found = null;
    CLASS_ORDER.forEach((cls) => {
      const path = CLASS_STARTERS[cls];
      if (!path || found) return;
      path.archetypes.forEach((a) => {
        if (a.buildId === buildId) found = { cls, path, card: a };
      });
    });
    return found;
  }

  function renderClassPicker(body) {
    const eyebrow = $("#start-eyebrow");
    const title = $("#start-title");
    const hook = $("#start-hook");
    const art = $("#start-art");
    const styles = typeof PLAYSTYLES !== "undefined" ? PLAYSTYLES : [];
    const qs = new URLSearchParams(location.search);
    const style = styles.find((s) => s.id === qs.get("s")) || null;
    document.title = "Start a class — Meta Moo";
    if (art) {
      art.hidden = true;
      art.innerHTML = "";
    }

    /* One card per build that fits the chosen style, with the way back to its
       class path. Everything on it comes from CLASS_STARTERS. */
    function styleResult(buildId, repeated) {
      const found = starterCard(buildId);
      if (!found) return "";
      const a = found.card;
      return (
        '<article class="start-card panel">' +
        '<span class="start-tag">' +
        esc(found.cls) +
        "</span><h3>" +
        esc(a.name) +
        (repeated ? " (" + esc(found.cls) + ")" : "") +
        '</h3><p class="start-tagline">' +
        esc(a.tagline) +
        '</p><p class="muted">' +
        esc(a.body) +
        '</p><p class="start-link"><a class="head-action" href="start.html?c=' +
        esc(found.cls) +
        '">' +
        esc(found.cls) +
        " path →</a> " +
        '<a class="head-action" href="build.html?b=' +
        esc(a.buildId) +
        '">Build page →</a></p></article>'
      );
    }

    function styleTile(s) {
      const cards = s.builds.map(starterCard).filter(Boolean);
      const names = cards.map((found) => {
        const short = found.card.name.replace(/^The /, "");
        const same = cards.some((other) => other !== found && other.card.name === found.card.name);
        return same ? short + " (" + found.cls + ")" : short;
      });
      return (
        '<article class="start-card panel">' +
        '<span class="start-tag">' +
        s.builds.length +
        (s.builds.length === 1 ? " build" : " builds") +
        '</span><h3><a href="start.html?s=' +
        esc(s.id) +
        '">' +
        esc(s.name) +
        '</a></h3><p class="start-tagline">' +
        esc(s.question) +
        '</p><p class="muted">' +
        esc(names.join(" · ")) +
        '</p><p class="start-link"><a class="head-action" href="start.html?s=' +
        esc(s.id) +
        '">Show these paths →</a></p></article>'
      );
    }

    function classTiles() {
      return CLASS_ORDER.filter((c) => CLASS_STARTERS[c])
        .map((c) => {
          const d = CLASS_STARTERS[c];
          return (
            '<article class="start-card panel">' +
            '<span class="start-tag">' + esc(c) + "</span>" +
            '<h3><a href="start.html?c=' + c + '">' + esc(d.title) + "</a></h3>" +
            '<p class="start-tagline">' +
            d.archetypes.map((a) => esc(a.name.replace(/^The /, ""))).join(" · ") +
            "</p>" +
            '<p class="muted">' + esc(d.archetypeIntro) + "</p>" +
            '<p class="start-link"><a class="head-action" href="start.html?c=' + c + '">Open the path →</a></p>' +
            "</article>"
          );
        })
        .join("");
    }

    if (style) {
      if (eyebrow) eyebrow.textContent = "Start here · Play style";
      if (title) title.textContent = style.name;
      if (hook) {
        hook.innerHTML =
          "<p>" + esc(style.detail) + "</p>" +
          "<p>Every path below is the same solo self-found path: three builds, the levels to take and the ones to leave, " +
          "and the gear you can find before Act 5.</p>";
      }
      body.innerHTML =
        '<section class="section"><div class="wrap">' +
        '<div class="section-head"><div><span class="kicker">Pick a path</span><h2>The builds that fit</h2>' +
        "<p>Each card opens the class path it belongs to. The build page is the finished version of that card.</p></div></div>" +
        '<div class="grid grid-3">' +
        style.builds
          .map((buildId) => {
            const found = starterCard(buildId);
            const same = found
              ? style.builds.filter((other) => {
                  const card = starterCard(other);
                  return card && card.card.name === found.card.name;
                }).length
              : 0;
            return styleResult(buildId, same > 1);
          })
          .join("") +
        "</div>" +
        '<p class="start-link" style="margin-top:26px">' +
        styles
          .filter((s) => s.id !== style.id)
          .map((s) => '<a class="chip" href="start.html?s=' + esc(s.id) + '">' + esc(s.name) + "</a>")
          .join(" ") +
        ' <a class="chip" href="start.html">All play styles</a></p>' +
        "</div></section>";
      return;
    }

    if (eyebrow) eyebrow.textContent = "Start here · Play style";
    if (title) title.textContent = "How do you want to fight?";
    if (hook) {
      hook.innerHTML =
        "<p>Pick the way you want to play and the page shows the builds that do it. Every one is the same solo " +
        "self-found path: three builds, the levels to take and the ones to leave, and the gear you can actually " +
        "find before Act 5 — no trades, no ladder-only gear, Resurrected only.</p>";
    }
    body.innerHTML =
      '<section class="section"><div class="wrap">' +
      '<div class="section-head"><div><span class="kicker">Pick a style</span><h2>Five ways to play</h2>' +
      "<p>Ranged, melee, an army, or a spell from a safe distance. Start from what you want to be doing, not from " +
      "a class name.</p></div></div>" +
      '<div class="grid grid-3">' + styles.map(styleTile).join("") + "</div>" +
      "</div></section>" +
      '<section class="section"><div class="wrap">' +
      '<div class="section-head"><div><span class="kicker">Or pick a class</span><h2>Where do you want to start?</h2>' +
      "<p>If this is a first character, the Necromancer, Hammerdin, Javazon and Lightning Trapper are the four " +
      "that reach Hell on shopped gear.</p></div></div>" +
      '<div class="grid grid-3">' + classTiles() + "</div>" +
      "</div></section>";
  }

  function renderStart() {
    const body = $("#start-body");
    if (!body) return;
    const qs = new URLSearchParams(location.search);
    const data = CLASS_STARTERS[qs.get("c")];
    if (!data) {
      renderClassPicker(body);
      return;
    }

    document.title = data.title + " — Meta Moo";
    const eyebrow = $("#start-eyebrow");
    const title = $("#start-title");
    const hook = $("#start-hook");
    if (eyebrow) eyebrow.textContent = data.eyebrow;
    if (title) title.textContent = data.title;
    if (hook) hook.innerHTML = data.hook.map((p) => "<p>" + esc(p) + "</p>").join("");
    const picker = $("#start-choose");
    if (picker) picker.hidden = true;

    const startArt = $("#start-art");
    if (startArt) {
      startArt.hidden = false;
      startArt.innerHTML =
        '<img src="' + artFor({ class: data.cls }) + '" alt="' + esc(data.cls) + ' illustration" width="880" height="1184">';
    }

    function card(a) {
      const link = a.buildId
        ? '<a class="head-action" href="build.html?b=' + esc(a.buildId) + '">' + esc(a.name) + " build →</a>"
        : '<a class="head-action" href="skill-tree.html">Map it in the builder →</a> <span class="muted">no build page yet</span>';
      return (
        '<article class="start-card panel">' +
        '<span class="start-tag">' + esc(a.fit) + "</span>" +
        "<h3>" + esc(a.name) + "</h3>" +
        '<p class="start-tagline">' + esc(a.tagline) + "</p>" +
        '<p class="muted">' + esc(a.body) + "</p>" +
        '<p class="start-link">' + link + "</p></article>"
      );
    }

    body.innerHTML =
      '<section class="section">' +
      '<div class="wrap">' +
      '<div class="section-head"><div><span class="kicker">Pick a path</span><h2>Three ways to play</h2>' +
      "<p>" + esc(data.archetypeIntro) + "</p></div></div>" +
      '<div class="grid grid-3">' + data.archetypes.map(card).join("") + "</div>" +
      "</div></section>" +
      '<section class="section">' +
      '<div class="wrap">' +
      '<div class="split start-split">' +
      '<div><span class="kicker">The focus</span><h2>' + esc(data.focusTitle) + "</h2><p class=\"muted\">" + esc(data.focusIntro) + "</p></div>" +
      '<ol class="start-points">' +
      data.focus.map((f) => "<li><strong>" + esc(f.head) + "</strong><span>" + esc(f.body) + "</span></li>").join("") +
      "</ol></div></div></section>" +
      '<section class="section">' +
      '<div class="wrap">' +
      '<div class="section-head"><div><span class="kicker">Level by level</span><h2>What to take, and what to leave</h2>' +
      "<p>" + esc(data.levelIntro) + "</p></div></div>" +
      '<div class="table-wrap" tabindex="0"><table class="data"><thead><tr><th>Levels</th><th>Take</th><th>Leave</th><th>Why</th></tr></thead><tbody>' +
      data.levels
        .map(
          (l) =>
            '<tr><td class="strong">' + esc(l.band) + "</td><td>" + esc(l.take) + "</td><td>" + esc(l.skip) + "</td><td>" + esc(l.why) + "</td></tr>"
        )
        .join("") +
      "</tbody></table></div>" +
      '<div class="start-opening"><h3>The first ' + data.opening.length + " points, in order</h3><ol>" +
      data.opening.map((p) => "<li>" + esc(p) + "</li>").join("") +
      "</ol></div></div></section>" +
      '<section class="section">' +
      '<div class="wrap">' +
      '<div class="section-head"><div><span class="kicker">Gear</span><h2>The gear you can actually find</h2>' +
      "<p>" + esc(data.gearIntro) + "</p></div></div>" +
      '<div class="table-wrap" tabindex="0"><table class="data"><thead><tr><th>Slot</th><th>Find</th><th>Why it is enough</th></tr></thead><tbody>' +
      data.gear
        .map((g) => '<tr><td class="strong">' + esc(g.slot) + "</td><td>" + esc(g.find) + "</td><td>" + esc(g.why) + "</td></tr>")
        .join("") +
      "</tbody></table></div>" +
      '<div class="start-avoid"><h3>What not to take</h3><ul>' +
      data.avoid.map((a) => "<li><strong>" + esc(a.name) + "</strong><span>" + esc(a.why) + "</span></li>").join("") +
      "</ul></div></div></section>" +
      '<section class="section">' +
      '<div class="wrap"><div class="callout start-close"><p>' + esc(data.closing) + "</p><p>" +
      (data.primaryBuild
        ? '<a class="btn btn-sm" href="build.html?b=' + esc(data.primaryBuild) + '">Read the finished build</a> '
        : "") +
      '<a class="btn btn-sm btn-ghost" href="skill-tree.html">Open the skill tree builder</a>' +
      "</p></div></div></section>";
  }

  /* ---------------- metrics ---------------- */

  function bpTable(t, hitIndex, kind) {
    return (
      '<div class="bp-table" tabindex="0"><h3>' + esc(t.label) + " — " + (kind || "FCR") + ' %</h3><table><thead><tr>' +
      t.values.map((v) => "<th>" + v + "</th>").join("") +
      "</tr></thead><tbody><tr>" +
      t.frames.map((f, i) => '<td class="' + (hitIndex === i ? "hit" : "") + '">' + f + "f</td>").join("") +
      "</tr></tbody></table></div>"
    );
  }

  function renderMetrics() {
    const tabs = $$(".tab-btn");
    const panels = $$(".tab-panel");
    if (!tabs.length) return;

    function selectTab(name) {
      tabs.forEach((t) => {
        const on = t.dataset.tab === name;
        t.setAttribute("aria-selected", String(on));
        t.setAttribute("tabindex", on ? "0" : "-1");
      });
      panels.forEach((p) => {
        p.hidden = p.id !== "panel-" + name;
      });
      if (history.replaceState) history.replaceState(null, "", "#" + name);
    }

    tabs.forEach((t) => {
      t.addEventListener("click", () => selectTab(t.dataset.tab));
      t.addEventListener("keydown", (e) => {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        const i = tabs.indexOf(t);
        const next = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
        next.focus();
        selectTab(next.dataset.tab);
      });
    });

    /* A link like metrics.html#runewords opens that tab. The panels carry no
       id of their own, so a same-page link only changes the hash: read it here
       and bring the tabs back into view. */
    function tabFromHash() {
      const name = location.hash.replace("#", "");
      return name && $("#panel-" + name) ? name : null;
    }

    const tabBar = $(".tabs");
    window.addEventListener("hashchange", () => {
      const name = tabFromHash();
      if (!name) return;
      selectTab(name);
      if (tabBar) {
        /* Leave room for the sticky header, which would cover the tabs. */
        const top = tabBar.getBoundingClientRect().top + window.scrollY - 88;
        window.scrollTo({ top: Math.max(0, top) });
      }
    });

    selectTab(tabFromHash() || "breakpoints");

    /* breakpoint calculator */
    const calcClass = $("#calc-class");
    const calcInput = $("#calc-fcr");
    if (calcClass && calcInput) {
      calcClass.innerHTML = FCR_TABLES.map((t) => '<option value="' + t.id + '">' + esc(t.label) + "</option>").join("");
      const outFrames = $("#calc-frames");
      const outNext = $("#calc-next");
      const outPct = $("#calc-pct");

      function update() {
        const t = FCR_TABLES.find((x) => x.id === calcClass.value) || FCR_TABLES[0];
        const val = Math.max(0, Number(calcInput.value) || 0);
        let idx = 0;
        t.values.forEach((v, i) => {
          if (val >= v) idx = i;
        });
        outFrames.textContent = t.frames[idx] + " frames";
        outPct.textContent = t.values[idx] + "%";
        if (idx + 1 < t.values.length) {
          outNext.textContent = "+" + (t.values[idx + 1] - val) + "% → " + t.frames[idx + 1] + "f";
        } else {
          outNext.textContent = "Already maxed";
        }
        const grid = $("#fcr-tables");
        if (grid) grid.innerHTML = FCR_TABLES.map((x) => bpTable(x, x.id === t.id ? idx : -1, "FCR")).join("");
      }

      calcClass.addEventListener("change", update);
      calcInput.addEventListener("input", update);
      update();
    }

    const fhrGrid = $("#fhr-tables");
    if (fhrGrid) fhrGrid.innerHTML = FHR_TABLES.map((t) => bpTable(t, -1, "FHR")).join("");

    const iasGrid = $("#ias-tables");
    if (iasGrid) iasGrid.innerHTML = IAS_TABLES.map((t) => bpTable(t, -1, "IAS")).join("");

    /* runewords */
    const rwBody = $("#runeword-rows");
    if (rwBody) {
      const rwSearch = $("#runeword-search");
      const rwFilters = $("#runeword-filters");
      let tier = "all";

      /* A search result for a runeword lands here: ?q=Enigma fills the box
         before the table is drawn for the first time. */
      const presetQuery = new URLSearchParams(location.search).get("q");
      if (presetQuery) rwSearch.value = presetQuery;

      rwFilters.innerHTML = ["all", "levelling", "mid", "endgame"]
        .map(
          (t) =>
            '<button class="filter-btn" type="button" data-tier="' + t + '" aria-pressed="' + (t === "all") + '">' +
            (t === "all" ? "All" : t.charAt(0).toUpperCase() + t.slice(1)) +
            "</button>"
        )
        .join("");

      /* The recipe's source, as a small link at the end of the rune list. Every
         row names one; the build fails if a row names a source that is not in
         RUNEWORD_SOURCES. */
      function rwSource(code) {
        const source = (typeof RUNEWORD_SOURCES !== "undefined" && RUNEWORD_SOURCES[code]) || null;
        if (!source) return "";
        return (
          ' <a class="rw-src" href="' + esc(source.url) + '" rel="nofollow noopener" title="Recipe source: ' +
          esc(source.label) + '"><span aria-hidden="true">↗</span><span class="sr-only">Recipe source: ' +
          esc(source.label) + "</span></a>"
        );
      }

      /* The runes in order, each with its picture, so the order is visible and
         not only written down. */
      function rwRunes(runes) {
        return String(runes || "")
          .split("·")
          .map((part) => part.trim())
          .filter(Boolean)
          .map(
            (name) =>
              '<span class="rw-rune">' + runeIcon(name) + "<span>" + esc(name) + "</span></span>"
          )
          .join("");
      }

      /* The base, with the item type and the exact socket count spelled out. */
      function rwBase(base) {
        const parts = baseParts(base);
        if (!parts) return esc(base);
        return (
          '<strong>exactly ' +
          esc(parts.sockets) +
          " sockets</strong> " +
          (parts.types.length === 1 ? "in " : "in one of: ") +
          esc(parts.types.join(", ")) +
          (parts.note ? '<span class="rw-base-note">' + esc(parts.note) + "</span>" : "")
        );
      }

      function drawRunes() {
        const q = (rwSearch.value || "").toLowerCase().trim();
        const rows = RUNEWORDS.filter((r) => {
          const okTier = tier === "all" || r.tier === tier;
          const hay = (r.name + " " + r.runes + " " + r.base + " " + (r.bestFor || "") + " " + r.effect).toLowerCase();
          return okTier && hay.includes(q);
        });
        rwBody.innerHTML = rows.length
          ? rows
              .map(
                (r) =>
                  '<tr><td class="strong">' + esc(r.name) +
                  (r.ladder
                    ? ' <span class="rw-ladder" title="Where this recipe can be made">' +
                      (r.ladder === "off" ? "Non-Ladder only" : "Ladder only, base game") +
                      "</span>"
                    : "") +
                  "</td>" +
                  '<td class="runes">' + rwRunes(r.runes) + rwSource(r.src) + "</td>" +
                  '<td class="rw-base">' + rwBase(r.base) + "</td>" +
                  '<td class="rw-best">' + esc(r.bestFor || "") + "</td>" +
                  "<td>" + esc(r.effect) + "</td></tr>"
              )
              .join("")
          : '<tr><td colspan="5" class="muted">No runewords match that search.</td></tr>';
        const count = $("#runeword-count");
        if (count) count.textContent = rows.length + " runewords";
      }

      rwFilters.addEventListener("click", (e) => {
        const btn = e.target.closest(".filter-btn");
        if (!btn) return;
        tier = btn.dataset.tier;
        $$(".filter-btn", rwFilters).forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        drawRunes();
      });
      rwSearch.addEventListener("input", drawRunes);
      drawRunes();
    }

    /* rune sources */
    const sourceGrid = $("#rune-sources");
    if (sourceGrid) {
      sourceGrid.innerHTML = RUNE_FARMING.map(
        (s) =>
          '<article class="panel panel-stack"><h3>' + esc(s.name) + "</h3>" +
          '<p class="muted" style="margin:0 0 8px;font-size:0.72rem;letter-spacing:0.12em;text-transform:uppercase;color:var(--gold)">' + esc(s.where) + "</p>" +
          '<p class="muted" style="margin:0 0 10px"><strong>Drops:</strong> ' + esc(s.range) + "</p>" +
          '<p class="muted" style="margin:0">' + esc(s.how) + "</p></article>"
      ).join("");
    }

    /* rune upgrades */
    const runeBody = $("#rune-rows");
    if (runeBody) {
      runeBody.innerHTML = RUNE_UPGRADES.map(
        (r) =>
          '<tr><td class="strong">' + esc(r[0]) + "</td><td>" + esc(r[1]) + "</td>" +
          '<td class="runes">' + esc(r[2]) + "×</td><td>" + (r[3] ? esc(r[3]) : "—") + "</td></tr>"
      ).join("");
    }

    /* areas */
    const areaBody = $("#area-rows");
    if (areaBody) {
      areaBody.innerHTML = AREAS.map(
        (a) =>
          '<tr><td class="strong">Act ' + esc(a.act) + "</td><td class=\"strong\">" + esc(a.name) + "</td>" +
          "<td class=\"runes\">" + a.level + "</td><td>" + esc(a.from) + "</td><td>" + esc(a.note) + "</td></tr>"
      ).join("");
    }

    /* sunders */
    const sunderGrid = $("#sunder-grid");
    if (sunderGrid) {
      sunderGrid.innerHTML = SUNDERS.map(
        (s) =>
          '<article class="sunder-card"><h3>' + esc(s.name) + "</h3>" +
          '<p class="breaks">Sunders ' + esc(s.breaks) + " immunity</p>" +
          '<p class="penalty">' + esc(s.penalty) + "</p>" +
          "<p>" + esc(s.note) + "</p></article>"
      ).join("");
    }
  }

  /* ---------------- character guide export ---------------- */

  const SKILL_POINT_BUDGET = 110; /* 98 levels plus the four quest points in each difficulty */

  /* The document page reads the planner's own parameters, from the query or the hash. */
  function planState() {
    const query = new URLSearchParams(location.search);
    const hash = new URLSearchParams(location.hash.replace(/^#/, ""));
    const get = (key) => query.get(key) || hash.get(key);

    let cls = get("c") || "";
    if (!CLASS_STATS[cls]) cls = "Paladin";

    const wanted = get("b") || "";
    const build = BUILDS.find((b) => b.id === wanted && b.class === cls) || null;

    const parts = String(get("s") || "")
      .split(",")
      .map((n) => parseInt(n, 10) || 0);
    const spent = { str: 0, dex: 0, vit: 0, energy: 0 };
    let left = STAT_BUDGET;
    STAT_KEYS.forEach((k, i) => {
      const want = Math.max(0, Math.floor(parts[i] || 0));
      spent[k] = Math.min(want, left);
      left -= spent[k];
    });

    const readJson = (key) => {
      try {
        return JSON.parse(localStorage.getItem(key) || "{}") || {};
      } catch (e) {
        return {};
      }
    };

    return {
      cls: cls,
      build: build,
      spent: spent,
      ranks: readJson("hcodex.skills." + cls),
      gear: readJson("hcodex.gear." + cls + "." + (build ? build.id : "free")),
    };
  }

  function planMarkdown(state) {
    const cls = state.cls;
    const build = state.build;
    const base = CLASS_STATS[cls];
    const spent = state.spent;
    const used = STAT_KEYS.reduce((sum, k) => sum + spent[k], 0);
    const left = STAT_BUDGET - used;

    const tree = skillTreeFor(cls);
    const skills = [];
    if (tree) {
      tree.list.forEach((s) => {
        const pts = Number(state.ranks[s.name]) || 0;
        if (pts) skills.push({ name: s.name, pts: pts, tree: tree.trees[s.tree] || "", pre: s.pre || [] });
      });
    }
    skills.sort((a, b) => b.pts - a.pts || a.name.localeCompare(b.name));
    const skillTotal = skills.reduce((sum, s) => sum + s.pts, 0);

    const life = Math.round(base.hpadd + base.vit + 98 * base.lifePerLevel + spent.vit * base.lifePerVit);
    const mana = Math.round(base.energy + 98 * base.manaPerLevel + spent.energy * base.manaPerEnergy);

    const cell = (value) => String(value).replace(/\|/g, "\\|");
    const out = [];

    out.push("# " + cls + (build ? " — " + build.name : " — character plan"), "");
    out.push("_Meta Moo · Diablo II: Resurrected · solo self-found_", "");
    out.push("- **Class:** " + cls);
    out.push(
      "- **Build:** " +
        (build
          ? build.name + " — " + build.archetype.toLowerCase() + ", " + build.damage.join(" / ").toLowerCase() + " damage"
          : "free plan, not compared against a Meta Moo build")
    );
    out.push("- **Target level:** 99");
    out.push("- **Stat points:** " + used + " of " + STAT_BUDGET + " placed");
    out.push("- **Skill points:** " + skillTotal + " of " + SKILL_POINT_BUDGET + " placed", "");

    out.push("## The character", "");
    out.push(
      build
        ? build.overview
        : "A " +
            cls +
            " planned from scratch. " +
            used +
            " stat points and " +
            skillTotal +
            " skill points are mapped below; pick a Meta Moo build in the planner and the gear, breakpoints and playstyle sections fill in too."
    , "");

    out.push("## Skill plan", "");
    if (skills.length) {
      out.push("| Skill | Points | Tree | Requires |", "| --- | --- | --- | --- |");
      skills.forEach((s) =>
        out.push(
          "| " + cell(s.name) + " | " + s.pts + " | " + cell(s.tree) + " | " + cell(s.pre.length ? s.pre.join(", ") : "—") + " |"
        )
      );
      out.push("");
      out.push(
        skillTotal +
          " of " +
          SKILL_POINT_BUDGET +
          " points placed" +
          (SKILL_POINT_BUDGET - skillTotal > 0
            ? " — " + (SKILL_POINT_BUDGET - skillTotal) + " still to spend before level 99."
            : " — the full budget.")
      );
    } else {
      out.push(
        "No skill plan is saved in this browser for the " + cls + ". Map one on the [skill tree](skill-tree.html) and it is included here automatically."
      );
    }
    out.push("");

    out.push("## Attributes", "");
    out.push("| Attribute | Base | From points | Total |", "| --- | --- | --- | --- |");
    STAT_KEYS.forEach((k) =>
      out.push("| " + STAT_LABELS[k] + " | " + base[k] + " | +" + spent[k] + " | **" + (base[k] + spent[k]) + "** |")
    );
    out.push("| Life before gear | — | — | **" + life + "** |");
    out.push("| Mana before gear | — | — | **" + mana + "** |", "");
    out.push(
      used +
        " of " +
        STAT_BUDGET +
        " points placed, " +
        left +
        " left. Life and mana are the level-99 values from the class base plus the points spent, before any gear or charms."
    , "");
    if (build) out.push("**The build asks for:** " + build.stats.plan + " " + build.stats.note, "");

    out.push("## Gear", "");
    if (build) {
      [
        ["starter", "Minimal"],
        ["mid", "Medium"],
        ["endgame", "High"],
      ].forEach((pair, gi) => {
        out.push("### " + pair[1], "");
        (build.gear[pair[0]] || []).forEach((item, i) => {
          out.push("- [" + (state.gear[gi + ":" + i] ? "x" : " ") + "] " + cell(item));
        });
        out.push("");
      });
      out.push("_Ticked boxes are the items already found in this browser's checklist._", "");
    } else {
      out.push("No build selected, so there is no gear list to carry over. Choose one in the [build planner](build-planner.html).", "");
    }

    if (build) {
      out.push("## Breakpoints", "");
      out.push("| Breakpoint | Target |", "| --- | --- |");
      build.breakpoints.forEach((b) => out.push("| " + cell(b.label) + " | " + cell(b.value) + " |"));
      out.push("");

      out.push("## How to play it", "");
      build.playstyle.forEach((p) => out.push("- " + p));
      out.push("");

      out.push("## The trade-offs", "");
      out.push("**What it does well**", "");
      build.pros.forEach((p) => out.push("- " + p));
      out.push("", "**Where it hurts**", "");
      build.cons.forEach((c) => out.push("- " + c));
      out.push("");

      if (build.tips && build.tips.length) {
        out.push("## Worth knowing", "");
        build.tips.forEach((t) => out.push("- " + t));
        out.push("");
      }
    }

    out.push("## Where to go next", "");
    if (build) out.push("- [Read the " + build.name + " build page](build.html?b=" + build.id + ") for the full write-up.");
    out.push("- [The level ladder](guide.html?g=difficulty-gates) — when to leave Normal, Nightmare and Hell.");
    out.push("- [Magic find that pays](guide.html?g=magic-find) — how to farm once the character is online.");
    out.push("- [Skill tree](skill-tree.html) — change the plan, then export it again.");
    out.push("");
    out.push(
      "_Generated from Meta Moo, an unofficial Diablo II: Resurrected fan reference. Diablo II and Diablo II: Resurrected are trademarks of Blizzard Entertainment._"
    );

    return out.join("\n");
  }

  /* Rendering the document from its own Markdown keeps the downloaded file and the page identical. */
  function mdInline(text) {
    return esc(text)
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
  }

  function mdToHtml(md) {
    const lines = md.split("\n");
    const out = [];
    let inList = false;
    let inTable = false;
    const closeList = () => {
      if (inList) {
        out.push("</ul>");
        inList = false;
      }
    };
    const closeTable = () => {
      if (inTable) {
        out.push("</tbody></table></div>");
        inTable = false;
      }
    };
    const row = (line) =>
      line
        .trim()
        .replace(/^\|/, "")
        .replace(/\|$/, "")
        .split("|")
        .map((c) => c.trim());

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      if (!line.trim()) {
        closeList();
        closeTable();
        continue;
      }

      if (/^#\s/.test(line)) {
        closeList();
        closeTable();
        out.push("<h1>" + mdInline(line.slice(2)) + "</h1>");
        continue;
      }
      if (/^##\s/.test(line)) {
        closeList();
        closeTable();
        out.push("<h2>" + mdInline(line.slice(3)) + "</h2>");
        continue;
      }
      if (/^###\s/.test(line)) {
        closeList();
        closeTable();
        out.push("<h3>" + mdInline(line.slice(4)) + "</h3>");
        continue;
      }

      if (/^\|/.test(line) && /^\|[\s:|-]+\|$/.test((lines[i + 1] || "").trim())) {
        closeList();
        closeTable();
        out.push('<div class="table-wrap" tabindex="0"><table class="data"><thead><tr>');
        out.push(row(line).map((c) => "<th>" + mdInline(c) + "</th>").join(""));
        out.push("</tr></thead><tbody>");
        inTable = true;
        i++;
        continue;
      }
      if (inTable && /^\|/.test(line)) {
        out.push("<tr>" + row(line).map((c) => "<td>" + mdInline(c) + "</td>").join("") + "</tr>");
        continue;
      }

      if (/^-\s/.test(line)) {
        closeTable();
        if (!inList) {
          out.push('<ul class="plan-list">');
          inList = true;
        }
        const task = line.match(/^- \[(x| )\]\s+(.*)$/);
        if (task) {
          out.push(
            '<li class="plan-tick"><span aria-hidden="true">' +
              (task[1] === "x" ? "✓" : "○") +
              "</span> " +
              mdInline(task[2]) +
              "</li>"
          );
        } else {
          out.push("<li>" + mdInline(line.slice(2)) + "</li>");
        }
        continue;
      }

      closeList();
      closeTable();
      if (/^_.*_$/.test(line)) out.push('<p class="plan-sub">' + mdInline(line.slice(1, -1)) + "</p>");
      else out.push("<p>" + mdInline(line) + "</p>");
    }

    closeList();
    closeTable();
    return out.join("\n");
  }

  function renderPlan() {
    const doc = $("#plan-doc");
    if (!doc) return;

    const state = planState();
    const markdown = planMarkdown(state);
    doc.innerHTML = mdToHtml(markdown);

    const label = state.cls + (state.build ? " — " + state.build.name : "");
    document.title = label + " — Meta Moo";

    const params = new URLSearchParams();
    params.set("c", state.cls);
    if (state.build) params.set("b", state.build.id);
    const placed = STAT_KEYS.map((k) => state.spent[k]).join(",");
    if (STAT_KEYS.some((k) => state.spent[k])) params.set("s", placed);
    const back = $("#plan-back");
    if (back) back.href = "build-planner.html#" + params.toString();

    const message = (text) => {
      const el = $("#plan-msg");
      if (!el) return;
      el.textContent = text;
      el.hidden = !text;
    };

    const slug = (state.cls + "-" + (state.build ? state.build.id : "plan"))
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    const download = $("#plan-download");
    if (download)
      download.addEventListener("click", () => {
        const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "meta-moo-" + slug + ".md";
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
        message("Downloaded meta-moo-" + slug + ".md");
      });

    const copy = $("#plan-copy");
    if (copy)
      copy.addEventListener("click", () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(markdown).then(
            () => message("Markdown copied — paste it anywhere."),
            () => message("The browser blocked copying; use Download .md instead.")
          );
        } else {
          message("This browser will not copy automatically; use Download .md instead.");
        }
      });

    const print = $("#plan-print");
    if (print) print.addEventListener("click", () => window.print());
  }

  /* ---------------- site search ---------------- */

  /* The index itself is written by tools/deploy-prep.py: one row per page the
     sitemap lists, then one per item and one per runeword, so the box finds a
     name as well as a page. Fetching it once keeps the box off every page's
     payload. A source checkout that was never built has no index, and the box
     says so rather than pretending the site has nothing in it. */
  let searchIndex = null;
  let searchState = "idle";

  function initSearch() {
    const header = $(".site-header");
    const bar = $(".site-header .wrap");
    if (!header || !bar) return;

    const button = document.createElement("button");
    button.className = "search-open";
    button.type = "button";
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-controls", "site-search");
    button.setAttribute("aria-label", "Search Meta Moo");
    /* The label collapses to its glyph on a narrow header; the aria-label
       keeps the button named either way. */
    button.innerHTML =
      '<svg class="search-icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false">' +
      '<circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" stroke-width="1.6"/>' +
      '<path d="m13 13 4.5 4.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>' +
      '<span class="search-label">Search</span>';
    bar.appendChild(button);

    const shell = document.createElement("div");
    shell.className = "site-search";
    shell.id = "site-search";
    shell.hidden = true;
    shell.innerHTML =
      '<div class="wrap">' +
      '<form class="search-form" role="search">' +
      '<input id="site-search-input" type="search" placeholder="Search builds, guides and pages" aria-label="Search Meta Moo" autocomplete="off">' +
      "</form>" +
      '<ul class="search-results" id="site-search-results" hidden></ul>' +
      '<p class="search-status" id="site-search-status" aria-live="polite"></p>' +
      "</div>";
    header.appendChild(shell);

    const form = $(".search-form", shell);
    const input = $("#site-search-input", shell);
    const list = $("#site-search-results", shell);
    const status = $("#site-search-status", shell);

    function render() {
      if (searchState === "failed") return;
      const query = input.value.trim().toLowerCase();
      if (!query) {
        list.hidden = true;
        status.textContent = searchIndex ? searchIndex.length + " entries indexed." : "";
        return;
      }
      const words = query.split(/\s+/);
      const hits = [];
      (searchIndex || []).forEach((page, order) => {
        const title = page.title.toLowerCase();
        const hay = (title + " " + page.section + " " + page.text).toLowerCase();
        if (!words.every((w) => hay.indexOf(w) !== -1)) return;
        let score = 0;
        if (title.indexOf(query) === 0) score += 8;
        else if (title.indexOf(query) !== -1) score += 5;
        if (page.section.toLowerCase().indexOf(query) !== -1) score += 3;
        words.forEach((w) => {
          if (title.indexOf(w) !== -1) score += 2;
        });
        hits.push({ page: page, score: score, order: order });
      });
      hits.sort((a, b) => b.score - a.score || a.order - b.order);
      const top = hits.slice(0, 8);
      if (!top.length) {
        list.hidden = true;
        status.textContent = "No page matches “" + query + "”.";
        return;
      }
      list.innerHTML = top
        .map(
          (hit) =>
            '<li><a href="' +
            esc(hit.page.url) +
            '"><span class="search-title">' +
            esc(hit.page.title) +
            "</span><span class=\"search-section\">" +
            esc(hit.page.section) +
            "</span></a></li>"
        )
        .join("");
      list.hidden = false;
      status.textContent = hits.length + (hits.length === 1 ? " match." : " matches.");
    }

    function load() {
      if (searchState !== "idle") return;
      searchState = "loading";
      fetch("/search-index.json")
        .then((response) => (response.ok ? response.json() : Promise.reject(new Error(String(response.status)))))
        .then((data) => {
          searchIndex = Array.isArray(data.pages) ? data.pages : [];
          searchState = "ready";
          render();
        })
        .catch(() => {
          searchState = "failed";
          status.textContent = "Search reads the built site; this copy has no search index.";
        });
    }

    function open() {
      shell.hidden = false;
      button.setAttribute("aria-expanded", "true");
      input.focus();
      load();
    }

    function close() {
      shell.hidden = true;
      button.setAttribute("aria-expanded", "false");
    }

    button.addEventListener("click", () => (shell.hidden ? open() : close()));
    input.addEventListener("input", render);
    form.addEventListener("submit", (event) => event.preventDefault());

    input.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        close();
        button.focus();
      }
      if (event.key === "Enter") {
        const first = $("a", list);
        if (first) {
          event.preventDefault();
          first.click();
        }
      }
    });

    document.addEventListener("click", (event) => {
      if (shell.hidden) return;
      if (shell.contains(event.target) || button.contains(event.target)) return;
      close();
    });
  }

  /* ---------------- rune checker ---------------- */

  /* The stash is a plain count per rune, kept in localStorage under the same
     hcodex.* prefix as the planner so the site's stored state stays together. */
  const RUNE_STASH_KEY = "hcodex.runes";

  /* El to Zod, in ladder order, read from the cube recipe rather than repeated. */
  function runeOrder() {
    const order = RUNE_UPGRADES.map((row) => row[0]);
    const last = RUNE_UPGRADES.length ? RUNE_UPGRADES[RUNE_UPGRADES.length - 1][1] : "";
    if (last && order.indexOf(last) === -1) order.push(last);
    return order;
  }

  function recipeRunes(word) {
    return String(word.runes || "")
      .split("·")
      .map((part) => part.trim())
      .filter(Boolean);
  }

  function loadStash() {
    try {
      const saved = JSON.parse(localStorage.getItem(RUNE_STASH_KEY) || "{}");
      return saved && typeof saved === "object" ? saved : {};
    } catch (e) {
      return {};
    }
  }

  function saveStash(stash) {
    try {
      localStorage.setItem(RUNE_STASH_KEY, JSON.stringify(stash));
    } catch (e) {
      /* private window or full quota: the checker still works for this visit */
    }
  }

  /* Original marks for the 33 runes: a hex frame and three strokes picked by a
     hash of the rune's name, so each rune keeps one face of its own. These are
     drawn here, not taken from the game. */
  const RUNE_STROKES = [
    "M50 20V80", "M30 32L70 68", "M70 32L30 68", "M28 38H72", "M28 50H72", "M28 62H72",
    "M50 20L36 50L50 80", "M50 20L64 50L50 80", "M36 28V72", "M64 28V72",
    "M36 32L64 68", "M64 32L36 68", "M36 50L50 26L64 50L50 74Z", "M38 40H62V60H38Z",
    "M50 22V48L38 78", "M50 22V48L62 78",
  ];
  const runeSigils = {};
  const runeSigilKeys = {};

  function runeSigil(name) {
    if (runeSigils[name]) return runeSigils[name];
    let seed = 7;
    for (let index = 0; index < name.length; index++) {
      seed = (seed * 31 + name.charCodeAt(index)) % 100003;
    }
    let strokes = [];
    for (let attempt = 0; attempt < 60 && !strokes.length; attempt++) {
      const picks = [];
      let state = seed + attempt * 977;
      while (picks.length < 3) {
        state = (state * 73 + 19) % 100003;
        const pick = state % RUNE_STROKES.length;
        if (picks.indexOf(pick) === -1) picks.push(pick);
      }
      const key = picks.slice().sort((a, b) => a - b).join(",");
      if (!runeSigilKeys[key]) {
        runeSigilKeys[key] = name;
        strokes = picks.map((pick) => RUNE_STROKES[pick]);
      }
    }
    runeSigils[name] = strokes;
    return strokes;
  }

  /* "<n>-socket <type>[ or <type>]" from a runeword row, with the note that
     says what the type covers. The rune checker and the metrics table both
     read a base through this. */
  function baseParts(base) {
    const match = String(base || "").match(/^(\d+)-socket (.+)$/);
    if (!match) return null;
    const types = match[2].split(" or ");
    const note =
      types.length === 1 && typeof BASE_TYPES !== "undefined" ? BASE_TYPES[types[0]] || "" : "";
    return { sockets: match[1], types, note };
  }

  function runeIcon(name, extra) {
    return (
      '<svg class="rune-sigil' +
      (extra ? " " + extra : "") +
      '" viewBox="0 0 100 100" aria-hidden="true" focusable="false">' +
      '<polygon class="rune-sigil-frame" points="50,6 88,28 88,72 50,94 12,72 12,28"/>' +
      runeSigil(name)
        .map((d) => '<path d="' + d + '"/>')
        .join("") +
      "</svg>"
    );
  }

  function initRuneChecker() {
    const grid = $("#rune-grid");
    if (!grid) return;
    const stash = loadStash();
    const order = runeOrder();
    const stockRow = $("#rune-stock");
    const results = $("#rune-results");
    const count = $("#rune-count");
    const reset = $("#rune-reset");
    const modeRow = $("#rune-mode");
    /* "add" or "remove": what a click on a rune in the grid does. */
    let mode = "add";
    const TIERS = [
      ["levelling", "Levelling words"],
      ["mid", "Mid-game words"],
      ["endgame", "Endgame words"],
    ];

    function total() {
      return order.reduce((sum, name) => sum + (stash[name] || 0), 0);
    }

    function addRune(name, amount) {
      const next = (stash[name] || 0) + amount;
      if (next > 0) stash[name] = next;
      else delete stash[name];
      saveStash(stash);
      draw();
    }

    /* The same small source link the runeword table uses. */
    function sourceLink(code) {
      const source = (typeof RUNEWORD_SOURCES !== "undefined" && RUNEWORD_SOURCES[code]) || null;
      if (!source) return "";
      return (
        ' <a class="rw-src" href="' +
        esc(source.url) +
        '" rel="nofollow noopener" title="Recipe source: ' +
        esc(source.label) +
        '"><span aria-hidden="true">↗</span><span class="sr-only">Recipe source: ' +
        esc(source.label) +
        "</span></a>"
      );
    }

    /* Runes still missing for one recipe, as "2 Um" style strings. */
    function missingRunes(runes) {
      const need = {};
      runes.forEach((name) => {
        need[name] = (need[name] || 0) + 1;
      });
      return Object.keys(need)
        .map((name) => ({ name, gap: need[name] - (stash[name] || 0) }))
        .filter((entry) => entry.gap > 0)
        .map((entry) => (entry.gap > 1 ? entry.gap + " " : "") + entry.name);
    }

    /* How many of each rune a recipe wants, and how many of them are missing. */
    function runeNeed(word) {
      const need = {};
      recipeRunes(word).forEach((name) => {
        need[name] = (need[name] || 0) + 1;
      });
      return need;
    }

    /* The runes a word wants, with a picture each: gold for one you hold, amber
       for one you still need. */
    function needStrip(word) {
      const need = runeNeed(word);
      return (
        '<ul class="rune-needs">' +
        Object.keys(need)
          .map((name) => {
            const held = stash[name] || 0;
            const short = Math.max(0, need[name] - held);
            return (
              '<li class="rune-need' +
              (short ? " is-missing" : "") +
              '">' +
              runeIcon(name) +
              '<span class="rune-need-body"><span class="rune-need-name">' +
              esc(name) +
              (need[name] > 1 ? " ×" + need[name] : "") +
              '</span><span class="rune-need-state">' +
              (short ? "missing " + short : "you have " + need[name]) +
              "</span></span></li>"
            );
          })
          .join("") +
        "</ul>"
      );
    }

    /* The base, stated the way the game checks it: one of the allowed item
       types, and exactly the number of sockets the recipe uses. */
    function baseLine(word) {
      const parts = baseParts(word.base);
      if (!parts) return "";
      return (
        '<p class="rune-base"><span class="rune-label">Base</span> exactly ' +
        esc(parts.sockets) +
        (parts.types.length === 1 ? " sockets in " : " sockets in one of: ") +
        esc(parts.types.join(", ")) +
        (parts.note ? " — " + esc(parts.note) : "") +
        ".</p>"
      );
    }

    /* What the reader does with the runes they have. */
    function stepLine(word) {
      const runes = recipeRunes(word);
      return (
        '<p class="rune-steps"><span class="rune-label">Do this</span> put ' +
        runes
          .map((name, index) => (index === 0 ? "" : "then ") + "<strong>" + esc(name) + "</strong>")
          .join(", ") +
        " into the base, in that order.</p>"
      );
    }

    /* The cube ladder, lowest step first: 3 of a rune (2 above Pul) plus a gem
       make the next rune up. */
    const upStep = {};
    RUNE_UPGRADES.forEach((row) => {
      upStep[row[1]] = { from: row[0], size: Number(row[2]), gem: row[3] };
    });

    /* The cube route from the runes in the stash to a missing rune, or null if
       the stash cannot pay for it. Each step remembers how many runes it needs
       from the step below. */
    function cubeRoute(name, copies) {
      const route = [];
      let current = name;
      let want = copies;
      for (let depth = 0; depth < 4; depth++) {
        const step = upStep[current];
        if (!step) return null;
        const need = want * step.size;
        route.push({ from: step.from, to: current, need, make: want, gem: step.gem });
        if ((stash[step.from] || 0) >= need) return route;
        current = step.from;
        want = need;
      }
      return null;
    }

    function cubeNotes(word) {
      const need = runeNeed(word);
      return Object.keys(need)
        .map((name) => {
          const short = need[name] - (stash[name] || 0);
          if (short <= 0) return "";
          const route = cubeRoute(name, short);
          if (!route) return "";
          const steps = route
            .slice()
            .reverse()
            .map(
              (step) =>
                "combine " +
                step.need +
                " × " +
                step.from +
                (step.gem ? " + 1 " + step.gem : "") +
                " into " +
                step.make +
                " × " +
                step.to
            );
          return '<p class="rune-cube"><span class="rune-label">Cube</span> ' + esc(steps.join(", then ")) + ".</p>";
        })
        .join("");
    }

    function row(word, short) {
      return (
        '<li class="rune-hit"><p class="rune-hit-head"><strong>' +
        esc(word.name) +
        '</strong><span class="rune-recipe">' +
        esc(word.runes) +
        sourceLink(word.src) +
        "</span>" +
        (short ? "" : '<span class="rune-flag">You have these — make this</span>') +
        "</p>" +
        needStrip(word) +
        '<p class="rune-effect">' +
        esc(word.effect) +
        "</p>" +
        baseLine(word) +
        stepLine(word) +
        (short ? cubeNotes(word) : "") +
        "</li>"
      );
    }

    function draw() {
      order.forEach((name) => {
        const button = grid.querySelector('[data-rune="' + name + '"]');
        if (!button) return;
        const held = stash[name] || 0;
        button.querySelector(".rune-count").textContent = held ? String(held) : "";
        button.classList.toggle("has", held > 0);
        button.setAttribute(
          "aria-label",
          (mode === "remove" ? "Remove one " : "Add ") + name + (held ? " (you have " + held + ")" : "")
        );
      });
      grid.classList.toggle("is-removing", mode === "remove");

      const held = order.filter((name) => stash[name]);
      stockRow.innerHTML =
        held
          .map(
            (name) =>
              '<button class="chip rune-chip" type="button" data-remove="' +
              esc(name) +
              '" aria-label="Remove one ' +
              esc(name) +
              '">' +
              runeIcon(name, "rune-sigil-chip") +
              esc(name) +
              ' <span class="rune-chip-count">×' +
              stash[name] +
              "</span></button>"
          )
          .join("") || '<span class="muted" style="font-size:0.82rem">No runes yet. Add them from the grid above.</span>';

      const hits = [];
      const short = [];
      RUNEWORDS.forEach((word) => {
        const missing = missingRunes(recipeRunes(word));
        if (!missing.length) hits.push(word);
        else if (missing.length <= 2) short.push({ word, missing });
      });

      const held_total = total();
      count.textContent = held_total
        ? held_total +
          (held_total === 1 ? " rune" : " runes") +
          " · " +
          (hits.length
            ? hits.length + (hits.length === 1 ? " runeword" : " runewords") + " you can make now"
            : "no runeword yet")
        : "No runes in the stash yet.";

      let out = held_total
        ? '<p class="rune-intro">Gold is a rune you hold, amber is one you still need. A base must have a grey name — normal or superior, never magic, rare, set or unique — and exactly the socket count it says. One socket too many and the word will not form.</p>'
        : "";
      TIERS.forEach(([key, label]) => {
        const rows = hits.filter((word) => word.tier === key);
        if (!rows.length) return;
        out += '<h2 class="rune-group">' + esc(label) + '</h2><ul class="rune-list">' + rows.map((word) => row(word)).join("") + "</ul>";
      });
      if (short.length) {
        out +=
          '<h2 class="rune-group">One or two runes short</h2><ul class="rune-list">' +
          short.map((entry) => row(entry.word, true)).join("") +
          "</ul>";
      }
      results.innerHTML =
        out || '<p class="muted">Nothing from the list yet — every runeword needs at least two runes, so add a few and the matches appear here.</p>';
    }

    grid.innerHTML = order
      .map(
        (name) =>
          '<button class="rune-btn" type="button" data-rune="' +
          esc(name) +
          '" aria-label="Add ' +
          esc(name) +
          '">' +
          runeIcon(name) +
          '<span class="rune-btn-name">' +
          esc(name) +
          '</span><span class="rune-count" aria-hidden="true"></span></button>'
      )
      .join("");

    grid.addEventListener("click", (event) => {
      const button = event.target.closest("[data-rune]");
      if (button) addRune(button.dataset.rune, mode === "remove" ? -1 : 1);
    });

    if (modeRow) {
      modeRow.addEventListener("click", (event) => {
        const button = event.target.closest("[data-mode]");
        if (!button || button.dataset.mode === mode) return;
        mode = button.dataset.mode;
        modeRow.querySelectorAll("[data-mode]").forEach((other) => {
          other.setAttribute("aria-pressed", other === button ? "true" : "false");
        });
        draw();
      });
    }

    stockRow.addEventListener("click", (event) => {
      const button = event.target.closest("[data-remove]");
      if (button) addRune(button.dataset.remove, -1);
    });

    reset.addEventListener("click", () => {
      Object.keys(stash).forEach((name) => delete stash[name]);
      saveStash(stash);
      draw();
    });

    draw();
  }

  /* ---------------- boot ---------------- */

  document.addEventListener("DOMContentLoaded", function () {
    initNav();
    initRunes();
    initSearch();
    const page = document.body.dataset.page;
    if (page === "home") renderHome();
    if (page === "builds") renderBuildsIndex();
    if (page === "build") renderBuildDetail();
    if (page === "guides") renderGuidesIndex();
    if (page === "guide") renderGuideDetail();
    if (page === "chronicles") {
      renderChroniclesIndex();
      initPrompt();
    }
    if (page === "chronicle") renderChronicleDetail();
    if (page === "build-planner") renderBuildPlanner();
    if (page === "start") renderStart();
    if (page === "metrics") renderMetrics();
    if (page === "skill-tree") renderSkillTree();
    if (page === "plan") renderPlan();
    if (page === "runes") initRuneChecker();
  });
})();
