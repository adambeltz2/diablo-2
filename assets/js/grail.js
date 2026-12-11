/* Holy Grail tracker on /grail.

   Ticks off every unique, set item and runeword in GRAIL (assets/js/grail-data.js,
   written by tools/build-grail.py from the game's tables). The ticks live in this
   browser under their own key and travel only in a backup file the player
   downloads. Nothing here touches the planner, the keep list or app.js state. */

(function () {
  "use strict";

  var KEY = "metamoo.grail.v1";
  var APP = "metamoo-grail";
  var data = window.GRAIL || (typeof GRAIL !== "undefined" ? GRAIL : null);
  var listEl = document.getElementById("grail-list");
  var progressEl = document.getElementById("grail-progress");
  if (!data || !listEl || !progressEl) return;

  var searchEl = document.getElementById("grail-search");
  var tabsEl = document.getElementById("grail-tabs");
  var missingEl = document.getElementById("grail-missing");
  var countEl = document.getElementById("grail-count");
  var statusEl = document.getElementById("grail-status");
  var backupEl = document.getElementById("grail-backup");
  var importEl = document.getElementById("grail-import");
  var clearEl = document.getElementById("grail-clear");

  /* ---------- the item list, flattened once ---------- */

  var KINDS = [
    { key: "uniques", label: "Uniques" },
    { key: "sets", label: "Set items" },
    { key: "runewords", label: "Runewords" }
  ];
  var items = [];
  var byId = {};
  data.uniques.forEach(function (r) {
    items.push({ id: "u" + r[0], kind: "uniques", name: r[1], sub: r[2], group: r[3] });
  });
  data.sets.forEach(function (r) {
    items.push({ id: "s" + r[0], kind: "sets", name: r[1], sub: r[2], group: r[3] });
  });
  data.runewords.forEach(function (r) {
    items.push({ id: "r" + r[0], kind: "runewords", name: r[1], sub: r[2], group: "Runewords" });
  });
  items.forEach(function (it) {
    it.hay = fold(it.name + " " + it.sub + " " + it.group);
    byId[it.id] = it;
  });

  function fold(text) {
    return String(text).toLowerCase().replace(/[‘’'`]/g, "").replace(/\s+/g, " ");
  }

  /* ---------- storage ---------- */

  function clean(raw) {
    var found = {};
    var src = raw && typeof raw === "object" && raw.found && typeof raw.found === "object" ? raw.found : {};
    Object.keys(src).forEach(function (id) {
      if (!byId[id]) return;
      var v = src[id];
      found[id] = typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : "";
    });
    var ui = raw && raw.ui && typeof raw.ui === "object" ? raw.ui : {};
    var tab = ui.tab === "uniques" || ui.tab === "sets" || ui.tab === "runewords" ? ui.tab : "all";
    return { v: 1, found: found, ui: { tab: tab, missing: ui.missing === true } };
  }

  function load() {
    try {
      return clean(JSON.parse(window.localStorage.getItem(KEY) || "{}"));
    } catch (err) {
      return clean({});
    }
  }

  var storageOk = true;
  function save() {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(state));
      storageOk = true;
    } catch (err) {
      if (storageOk) say("This browser is not saving your ticks. Download a backup before you leave the page.");
      storageOk = false;
    }
  }

  var state = load();

  function today() {
    var d = new Date();
    return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
  }

  function say(text) {
    if (statusEl) statusEl.textContent = text;
  }

  /* ---------- progress ---------- */

  function tally(filter) {
    var have = 0;
    var total = 0;
    items.forEach(function (it) {
      if (!filter(it)) return;
      total += 1;
      if (Object.prototype.hasOwnProperty.call(state.found, it.id)) have += 1;
    });
    return { have: have, total: total };
  }

  function pct(t) {
    return t.total ? Math.round((t.have / t.total) * 100) : 0;
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function bar(label, t) {
    var row = el("div", "grail-bar");
    var head = el("div", "grail-bar-head");
    head.appendChild(el("span", "grail-bar-label", label));
    head.appendChild(el("span", "grail-bar-num", t.have + " of " + t.total));
    row.appendChild(head);
    var track = el("div", "grail-track");
    track.setAttribute("role", "progressbar");
    track.setAttribute("aria-label", label);
    track.setAttribute("aria-valuemin", "0");
    track.setAttribute("aria-valuemax", String(t.total));
    track.setAttribute("aria-valuenow", String(t.have));
    var fill = el("div", "grail-fill");
    fill.style.width = pct(t) + "%";
    track.appendChild(fill);
    row.appendChild(track);
    return row;
  }

  function completeSets() {
    var sets = {};
    items.forEach(function (it) {
      if (it.kind !== "sets") return;
      sets[it.group] = sets[it.group] || { have: 0, total: 0 };
      sets[it.group].total += 1;
      if (Object.prototype.hasOwnProperty.call(state.found, it.id)) sets[it.group].have += 1;
    });
    var done = 0;
    var names = Object.keys(sets);
    names.forEach(function (n) {
      if (sets[n].have === sets[n].total) done += 1;
    });
    return { have: done, total: names.length };
  }

  function renderProgress() {
    progressEl.textContent = "";
    progressEl.appendChild(el("h2", null, "Your grail"));
    var all = tally(function () { return true; });
    var big = el("p", "grail-total");
    var whole = pct(all);
    big.appendChild(el("strong", null, (all.have && !whole ? "<1" : whole) + "%"));
    big.appendChild(document.createTextNode(" found: " + all.have + " of " + all.total + " items"));
    progressEl.appendChild(big);
    KINDS.forEach(function (k) {
      progressEl.appendChild(bar(k.label, tally(function (it) { return it.kind === k.key; })));
    });
    var cs = completeSets();
    progressEl.appendChild(el("p", "muted grail-sets-done", cs.have + " of " + cs.total + " sets complete."));
  }

  /* ---------- the list ---------- */

  function groupsFor(kind) {
    var order = [];
    var seen = {};
    items.forEach(function (it) {
      if (it.kind !== kind || seen[it.group]) return;
      seen[it.group] = true;
      order.push(it.group);
    });
    return order;
  }

  function isFound(id) {
    return Object.prototype.hasOwnProperty.call(state.found, id);
  }

  function itemButton(it) {
    var b = el("button", "grail-item");
    b.type = "button";
    b.dataset.id = it.id;
    b.setAttribute("aria-pressed", isFound(it.id) ? "true" : "false");
    var box = el("span", "grail-box");
    box.setAttribute("aria-hidden", "true");
    b.appendChild(box);
    var text = el("span", "grail-text");
    text.appendChild(el("span", "grail-name", it.name));
    text.appendChild(el("span", "grail-sub", it.sub));
    b.appendChild(text);
    var when = el("span", "grail-when", isFound(it.id) && state.found[it.id] ? state.found[it.id] : "");
    b.appendChild(when);
    return b;
  }

  function groupCount(kind, group) {
    return tally(function (it) { return it.kind === kind && it.group === group; });
  }

  function renderList() {
    var q = fold(searchEl ? searchEl.value.trim() : "");
    var tab = state.ui.tab;
    var missing = state.ui.missing;
    listEl.textContent = "";
    var shown = 0;
    KINDS.forEach(function (k) {
      if (tab !== "all" && tab !== k.key) return;
      var section = el("section", "grail-kind");
      section.setAttribute("aria-label", k.label);
      if (tab === "all") section.appendChild(el("h2", "grail-kind-head", k.label));
      var any = false;
      groupsFor(k.key).forEach(function (g) {
        var rows = items.filter(function (it) {
          if (it.kind !== k.key || it.group !== g) return false;
          if (missing && isFound(it.id)) return false;
          return !q || it.hay.indexOf(q) !== -1;
        });
        if (!rows.length) return;
        any = true;
        shown += rows.length;
        var det = el("details", "grail-group");
        det.dataset.kind = k.key;
        det.dataset.group = g;
        if (q || k.key === "runewords" || tab !== "all") det.open = true;
        var sum = el("summary", "grail-group-head");
        sum.appendChild(el("span", "grail-group-name", g));
        var c = groupCount(k.key, g);
        var num = el("span", "grail-group-num", c.have + " of " + c.total);
        if (c.have === c.total) num.classList.add("is-done");
        sum.appendChild(num);
        det.appendChild(sum);
        var ul = el("ul", "grail-items");
        rows.forEach(function (it) {
          var li = el("li");
          li.appendChild(itemButton(it));
          ul.appendChild(li);
        });
        det.appendChild(ul);
        section.appendChild(det);
      });
      if (any) listEl.appendChild(section);
    });
    if (!shown) {
      listEl.appendChild(el("p", "muted grail-empty", missing && !q ? "Nothing left to find here. Well played." : "No item matches that search."));
    }
    if (countEl) {
      countEl.textContent = shown + (shown === 1 ? " item" : " items") + " shown" + (q ? " for “" + searchEl.value.trim() + "”" : "") + ".";
    }
  }

  function refreshGroup(it) {
    var dets = listEl.querySelectorAll("details.grail-group");
    for (var i = 0; i < dets.length; i++) {
      if (dets[i].dataset.kind === it.kind && dets[i].dataset.group === it.group) {
        var c = groupCount(it.kind, it.group);
        var num = dets[i].querySelector(".grail-group-num");
        num.textContent = c.have + " of " + c.total;
        num.classList.toggle("is-done", c.have === c.total);
      }
    }
  }

  listEl.addEventListener("click", function (ev) {
    var b = ev.target.closest ? ev.target.closest("button.grail-item") : null;
    if (!b || !byId[b.dataset.id]) return;
    var it = byId[b.dataset.id];
    if (isFound(it.id)) {
      delete state.found[it.id];
      say(it.name + " unticked.");
    } else {
      state.found[it.id] = today();
      say(it.name + " found.");
    }
    save();
    b.setAttribute("aria-pressed", isFound(it.id) ? "true" : "false");
    b.querySelector(".grail-when").textContent = isFound(it.id) ? state.found[it.id] : "";
    refreshGroup(it);
    renderProgress();
  });

  /* ---------- controls ---------- */

  function syncControls() {
    var btns = tabsEl ? tabsEl.querySelectorAll("button[data-tab]") : [];
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute("aria-pressed", btns[i].dataset.tab === state.ui.tab ? "true" : "false");
    }
    if (missingEl) missingEl.checked = state.ui.missing;
  }

  if (tabsEl) {
    tabsEl.addEventListener("click", function (ev) {
      var b = ev.target.closest ? ev.target.closest("button[data-tab]") : null;
      if (!b) return;
      state.ui.tab = b.dataset.tab;
      save();
      syncControls();
      renderList();
    });
  }
  if (missingEl) {
    missingEl.addEventListener("change", function () {
      state.ui.missing = missingEl.checked;
      save();
      renderList();
    });
  }
  if (searchEl) {
    var timer = null;
    searchEl.addEventListener("input", function () {
      clearTimeout(timer);
      timer = setTimeout(renderList, 120);
    });
  }

  /* ---------- backup, load, start over ---------- */

  if (backupEl) {
    backupEl.addEventListener("click", function () {
      var payload = { app: APP, v: 1, saved: today(), found: state.found };
      var url = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" }));
      var a = document.createElement("a");
      a.href = url;
      a.download = "metamoo-grail-" + today() + ".json";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      say("Backup downloaded: " + Object.keys(state.found).length + " items found.");
    });
  }

  if (importEl) {
    importEl.addEventListener("change", function () {
      var file = importEl.files && importEl.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var raw = JSON.parse(reader.result);
          if (!raw || raw.app !== APP) throw new Error("not ours");
          var next = clean({ found: raw.found, ui: state.ui });
          state.found = next.found;
          save();
          renderProgress();
          renderList();
          say("Backup loaded: " + Object.keys(state.found).length + " items found.");
        } catch (err) {
          say("That file is not a Meta Moo grail backup.");
        }
        importEl.value = "";
      };
      reader.readAsText(file);
    });
  }

  if (clearEl) {
    var armed = null;
    var label = clearEl.textContent;
    clearEl.addEventListener("click", function () {
      if (!armed) {
        clearEl.textContent = "Sure? Untick everything";
        armed = setTimeout(function () {
          clearEl.textContent = label;
          armed = null;
        }, 4000);
        return;
      }
      clearTimeout(armed);
      armed = null;
      clearEl.textContent = label;
      state.found = {};
      save();
      renderProgress();
      renderList();
      say("Started over. Nothing is ticked.");
    });
  }

  syncControls();
  renderProgress();
  renderList();
})();
