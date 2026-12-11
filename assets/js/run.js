/* Solo run tracker on /run.

   Reads RUN_TRACKS (assets/js/data-run.js, written by tools/deploy-prep.py from
   the `levels` table of every build in data.js) and ticks the plan off band by
   band. Ticks live in this browser under hcodex.run, one list per build.

   Nothing here decides what good play is: every line of the plan, and the level
   each band ends at, is the build page's own. */

(function () {
  "use strict";

  var KEY = "hcodex.run";
  var tracks = window.RUN_TRACKS || (typeof RUN_TRACKS !== "undefined" ? RUN_TRACKS : null);

  var pickEl = document.getElementById("run-build");
  var noteEl = document.getElementById("run-build-note");
  var missingEl = document.getElementById("run-missing");
  var bandsEl = document.getElementById("run-bands");
  var summaryEl = document.getElementById("run-summary");
  var barEl = document.getElementById("run-bar");
  var barNumEl = document.getElementById("run-bar-num");
  var nextEl = document.getElementById("run-next");
  var statusEl = document.getElementById("run-status");
  var resetEl = document.getElementById("run-reset");
  var copyEl = document.getElementById("run-copy");

  if (!pickEl || !bandsEl) return;

  if (!tracks || !tracks.length) {
    if (missingEl) {
      missingEl.hidden = false;
      missingEl.textContent =
        "The run tracker needs assets/js/data-run.js, the file the site build writes from the level-by-level plans. Build the site, or open a built copy, and this page fills in.";
    }
    if (summaryEl) summaryEl.textContent = "No plan loaded.";
    return;
  }

  var STEPS = [
    { key: "skills", label: "Skills" },
    { key: "stats", label: "Stats" },
    { key: "gear", label: "Gear" }
  ];

  /* ---------- storage ---------- */

  function blank() {
    return { v: 1, last: "", runs: {} };
  }

  function load() {
    try {
      var raw = JSON.parse(window.localStorage.getItem(KEY) || "{}");
      var state = blank();
      if (!raw || typeof raw !== "object") return state;
      if (typeof raw.last === "string") state.last = raw.last;
      var runs = raw.runs && typeof raw.runs === "object" ? raw.runs : {};
      Object.keys(runs).forEach(function (id) {
        var bands = runs[id] && typeof runs[id] === "object" ? runs[id] : {};
        var kept = {};
        Object.keys(bands).forEach(function (band) {
          var list = bands[band];
          if (!list || typeof list.length !== "number") return;
          kept[band] = [0, 1, 2].map(function (i) {
            return list[i] === true;
          });
        });
        state.runs[id] = kept;
      });
      return state;
    } catch (err) {
      return blank();
    }
  }

  var state = load();
  var storageOk = true;

  function save() {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(state));
      storageOk = true;
    } catch (err) {
      if (storageOk) say("This browser is not saving your ticks. Copy the summary before you leave the page.");
      storageOk = false;
    }
  }

  function say(text) {
    if (statusEl) statusEl.textContent = text;
  }

  /* ---------- the tracks ---------- */

  var byId = {};
  var order = [];
  tracks.forEach(function (track) {
    if (!track || !track.id || byId[track.id]) return;
    var bands = (track.bands || []).filter(function (band) {
      return band && typeof band.band === "string";
    });
    if (!bands.length) return;
    byId[track.id] = { id: track.id, name: track.name || track.id, cls: track.class || "", bands: bands };
    order.push(track.id);
  });

  if (!order.length) {
    if (missingEl) {
      missingEl.hidden = false;
      missingEl.textContent = "The plan file has no level-by-level plan in it, so there is nothing to tick yet.";
    }
    return;
  }

  /* Ticks for one build: one array of three booleans per band name. */
  function runFor(id) {
    if (!state.runs[id]) state.runs[id] = {};
    return state.runs[id];
  }

  function ticksFor(id, band) {
    var run = runFor(id);
    if (!run[band]) run[band] = [false, false, false];
    return run[band];
  }

  function ticked(id) {
    var track = byId[id];
    var done = 0;
    track.bands.forEach(function (band) {
      var ticks = ticksFor(id, band.band);
      ticks.forEach(function (on) {
        if (on) done += 1;
      });
    });
    return done;
  }

  /* The band name is a level range, so its top is the level it ends at. */
  function levelTarget(band) {
    var m = /(\d+)\s*[\u2013\u2014-]\s*(\d+)/.exec(String(band));
    return m ? Number(m[2]) : 0;
  }

  function bandsDone(id) {
    return byId[id].bands.filter(function (band) {
      return ticksFor(id, band.band).every(Boolean);
    }).length;
  }

  /* ---------- render ---------- */

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function fillPicker() {
    var groups = [];
    var seen = {};
    order.forEach(function (id) {
      var name = byId[id].cls || "Other";
      if (!seen[name]) {
        seen[name] = [];
        groups.push(name);
      }
      seen[name].push(id);
    });
    pickEl.innerHTML = "";
    groups.forEach(function (name) {
      var group = document.createElement("optgroup");
      group.label = name;
      seen[name].forEach(function (id) {
        var option = document.createElement("option");
        option.value = id;
        option.textContent = byId[id].name;
        group.appendChild(option);
      });
      pickEl.appendChild(group);
    });
    var wanted = state.last && byId[state.last] ? state.last : order[0];
    pickEl.value = wanted;
  }

  function renderBands(id) {
    var track = byId[id];
    bandsEl.innerHTML = "";
    track.bands.forEach(function (band) {
      var level = levelTarget(band.band);
      var article = el("article", "panel panel-stack run-band");

      var head = el("div", "run-band-head");
      head.appendChild(el("h3", "run-band-level", level ? "Level " + level : band.band));
      head.appendChild(el("span", "run-band-name", band.band));
      article.appendChild(head);

      var ticks = ticksFor(id, band.band);
      var count = el("p", "run-band-count muted");
      article.appendChild(count);

      var list = el("ul", "run-steps");
      STEPS.forEach(function (step, i) {
        var text = band[step.key] || "";
        if (!text) return;
        var item = el("li", "run-step");
        var label = document.createElement("label");
        label.className = "run-step-label";
        var box = document.createElement("input");
        box.type = "checkbox";
        box.className = "run-step-box";
        box.checked = ticks[i] === true;
        box.id = "run-" + id + "-" + i + "-" + band.band.replace(/\W+/g, "");
        box.addEventListener("change", function () {
          ticksFor(id, band.band)[i] = box.checked;
          save();
          updateCounts(id);
          updateProgress(id);
        });
        var key = el("span", "run-step-key", step.label);
        var body = el("span", "run-step-text", text);
        label.appendChild(box);
        label.appendChild(key);
        label.appendChild(body);
        item.appendChild(label);
        list.appendChild(item);
      });
      article.appendChild(list);
      bandsEl.appendChild(article);
    });
    updateCounts(id);
  }

  function updateCounts(id) {
    var bands = bandsEl.querySelectorAll(".run-band");
    byId[id].bands.forEach(function (band, i) {
      var node = bands[i];
      if (!node) return;
      var ticks = ticksFor(id, band.band);
      var have = ticks.filter(Boolean).length;
      var count = node.querySelector(".run-band-count");
      if (count) count.textContent = have + " of " + STEPS.length + " steps done";
      node.classList.toggle("is-done", have === STEPS.length);
    });
  }

  function updateProgress(id) {
    var track = byId[id];
    var totalBands = track.bands.length;
    var doneBands = bandsDone(id);
    var totalSteps = totalBands * STEPS.length;
    var doneSteps = ticked(id);

    if (barNumEl) barNumEl.textContent = doneBands + " of " + totalBands;
    if (barEl) barEl.style.width = (totalSteps ? Math.round((doneSteps / totalSteps) * 100) : 0) + "%";
    if (summaryEl) {
      summaryEl.textContent =
        track.name +
        (track.cls ? " · " + track.cls : "") +
        " — " +
        doneSteps +
        " of " +
        totalSteps +
        " steps, " +
        doneBands +
        " of " +
        totalBands +
        " bands done.";
    }
    if (nextEl) {
      var next = "";
      track.bands.some(function (band) {
        var ticks = ticksFor(id, band.band);
        for (var i = 0; i < STEPS.length; i += 1) {
          if (!ticks[i]) {
            var level = levelTarget(band.band);
            next =
              "Next step: " +
              (level ? "level " + level : "band " + band.band) +
              ", " +
              STEPS[i].label.toLowerCase() +
              ".";
            return true;
          }
        }
        return false;
      });
      nextEl.textContent = next || "Every step in this run is ticked. Start another character or reset this one.";
    }
  }

  function noteFor(id) {
    var track = byId[id];
    if (noteEl) {
      noteEl.innerHTML = "";
      noteEl.appendChild(document.createTextNode("The plan for " + track.name + " is on its build page: "));
      var link = document.createElement("a");
      link.href = "build.html?b=" + encodeURIComponent(id);
      link.textContent = track.name + " skills, stats and gear";
      noteEl.appendChild(link);
      noteEl.appendChild(document.createTextNode("."));
    }
  }

  function show(id) {
    state.last = id;
    save();
    renderBands(id);
    updateProgress(id);
    noteFor(id);
  }

  /* ---------- actions ---------- */

  function summaryText(id) {
    var track = byId[id];
    var lines = ["Meta Moo solo run: " + track.name + (track.cls ? " (" + track.cls + ")" : "")];
    track.bands.forEach(function (band) {
      var ticks = ticksFor(id, band.band);
      var level = levelTarget(band.band);
      lines.push("");
      lines.push((level ? "Level " + level : "Band " + band.band) + " (" + band.band + ")");
      STEPS.forEach(function (step, i) {
        lines.push((ticks[i] ? "[x] " : "[ ] ") + step.label + ": " + (band[step.key] || ""));
      });
    });
    return lines.join("\n");
  }

  function copySummary() {
    var text = summaryText(pickEl.value);
    var done = function () {
      say("Summary copied. Paste it wherever you keep your notes.");
    };
    var failed = function () {
      say("Copy did not work here. Select the text in the box and copy it by hand.");
    };
    if (window.navigator && window.navigator.clipboard && window.navigator.clipboard.writeText) {
      window.navigator.clipboard.writeText(text).then(done, function () {
        fallbackCopy(text, done, failed);
      });
    } else {
      fallbackCopy(text, done, failed);
    }
  }

  function fallbackCopy(text, done, failed) {
    var box = document.createElement("textarea");
    box.value = text;
    box.setAttribute("readonly", "readonly");
    box.className = "run-copy-box";
    document.body.appendChild(box);
    box.select();
    var ok = false;
    try {
      ok = document.execCommand && document.execCommand("copy");
    } catch (err) {
      ok = false;
    }
    if (ok) done();
    else failed();
    box.remove();
  }

  if (pickEl) {
    pickEl.addEventListener("change", function () {
      show(pickEl.value);
      say("");
    });
  }

  if (resetEl) {
    resetEl.addEventListener("click", function () {
      var id = pickEl.value;
      var track = byId[id];
      if (!window.confirm("Clear every tick for " + track.name + "? This cannot be undone.")) return;
      state.runs[id] = {};
      save();
      renderBands(id);
      updateProgress(id);
      say("Ticks cleared for " + track.name + ".");
    });
  }

  if (copyEl) copyEl.addEventListener("click", copySummary);

  fillPicker();
  show(pickEl.value);
})();
