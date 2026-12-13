/* Item list on /items.

   Renders every unique and set item in ITEMS (assets/js/items-data.js, written
   by tools/build-items.py from the game's own tables). Read only: no ticks, no
   storage, nothing shared with the grail tracker. The one number on the page is
   the item's required level, straight from the table. */

(function () {
  "use strict";

  var data = window.ITEMS || (typeof ITEMS !== "undefined" ? ITEMS : null);
  var tbody = document.getElementById("items-list");
  if (!data || !tbody) return;

  var searchEl = document.getElementById("items-search");
  var slotEl = document.getElementById("items-slot");
  var setEl = document.getElementById("items-set");
  var tabsEl = document.getElementById("items-tabs");
  var countEl = document.getElementById("items-count");
  var emptyEl = document.getElementById("items-empty");
  var wrapEl = document.getElementById("items-table-wrap");
  var hintEl = document.getElementById("items-scroll-hint");

  /* A search result for an item lands here with ?q= its name: fill the box, so
     the reader sees the one row they picked instead of all 532. */
  function queryParam(name) {
    var parts = (location.search || "").replace(/^\?/, "").split("&");
    for (var i = 0; i < parts.length; i++) {
      var pair = parts[i].split("=");
      if (decodeURIComponent(pair[0] || "").replace(/\+/g, " ") === name) {
        return decodeURIComponent((pair[1] || "").replace(/\+/g, " "));
      }
    }
    return "";
  }

  var preset = queryParam("q");
  if (preset) searchEl.value = preset;

  var rows = data.items.map(function (r) {
    return { id: r[0], name: r[1], base: r[2], slot: r[3], kind: r[4], level: r[5], set: r[6] };
  });
  rows.forEach(function (r) {
    r.hay = fold(r.name + " " + r.base + " " + r.slot + " " + r.set);
  });

  var kinds = { "": true, unique: true, set: true };
  var state = { kind: "", slot: "", set: "" };

  function fold(text) {
    return String(text).toLowerCase().replace(/[‘’'`]/g, "").replace(/\s+/g, " ");
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  /* ---------- the filters ---------- */

  data.slots.forEach(function (s) {
    var o = el("option", null, s);
    o.value = s;
    slotEl.appendChild(o);
  });

  var setNames = {};
  rows.forEach(function (r) {
    if (r.kind === "set" && r.set) setNames[r.set] = true;
  });
  Object.keys(setNames).sort(function (a, b) {
    return a.localeCompare(b);
  }).forEach(function (s) {
    var o = el("option", null, s);
    o.value = s;
    setEl.appendChild(o);
  });

  var totals = {
    all: rows.length,
    unique: rows.filter(function (r) { return r.kind === "unique"; }).length,
    set: rows.filter(function (r) { return r.kind === "set"; }).length,
    sets: Object.keys(setNames).length
  };

  /* ---------- render ---------- */

  function matches(r, q) {
    if (state.kind && r.kind !== state.kind) return false;
    if (state.slot && r.slot !== state.slot) return false;
    if (state.set && r.set !== state.set) return false;
    return !q || r.hay.indexOf(q) !== -1;
  }

  function render() {
    var q = fold(searchEl.value.trim());
    var shown = 0;
    var frag = document.createDocumentFragment();
    rows.forEach(function (r) {
      if (!matches(r, q)) return;
      shown += 1;
      var tr = el("tr");
      var nameCell = el("td", "strong");
      nameCell.appendChild(document.createTextNode(r.name));
      if (r.kind === "set" && r.set) nameCell.appendChild(el("span", "items-sub", r.set));
      tr.appendChild(nameCell);
      tr.appendChild(el("td", null, r.base));
      tr.appendChild(el("td", "items-slot", r.slot));
      tr.appendChild(el("td", "items-level", r.level ? String(r.level) : "—"));
      frag.appendChild(tr);
    });
    tbody.textContent = "";
    tbody.appendChild(frag);
    if (emptyEl) emptyEl.hidden = shown !== 0;

    var line = "Showing " + shown + " of " + totals.all + " items";
    if (q) line += " for “" + searchEl.value.trim() + "”";
    line += ". The list holds " + totals.unique + " uniques and " + totals.set + " set items in "
      + totals.sets + " sets.";
    if (countEl) countEl.textContent = line;
    syncHint();
  }

  /* The table scrolls sideways on a phone. The hint shows only when there is
     something to scroll to, so it is not noise on a wide screen. */
  function syncHint() {
    if (!wrapEl || !hintEl) return;
    hintEl.hidden = wrapEl.scrollWidth <= wrapEl.clientWidth + 4;
  }

  window.addEventListener("resize", syncHint);

  function syncSetFilter() {
    var showSets = state.kind !== "unique";
    setEl.disabled = !showSets;
    if (!showSets && state.set) {
      state.set = "";
      setEl.value = "";
    }
  }

  searchEl.addEventListener("input", render);
  slotEl.addEventListener("change", function () {
    state.slot = slotEl.value;
    render();
  });
  setEl.addEventListener("change", function () {
    state.set = setEl.value;
    render();
  });
  tabsEl.addEventListener("click", function (ev) {
    var btn = ev.target.closest ? ev.target.closest("button[data-kind]") : null;
    if (!btn || !kinds[btn.dataset.kind]) return;
    state.kind = btn.dataset.kind;
    var buttons = tabsEl.querySelectorAll("button[data-kind]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute("aria-pressed", buttons[i] === btn ? "true" : "false");
    }
    syncSetFilter();
    render();
  });

  syncSetFilter();
  render();
})();
