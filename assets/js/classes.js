/* Class comparison table on /classes.

   One row per class, read from the site's own build entries. The deploy build
   replaces data.js with data-classes.js (a slice holding BUILDS and
   CLASS_ORDER), so this file only asks for those two globals and says so when
   they are missing. It draws no number the build pages do not already hold:
   every value is copied from a build, never typed here.

   Needs from the slice: BUILDS (id, name, class, power, gearNeed, onlineBy,
   solo.rating, solo.note, damage) and CLASS_ORDER. */

(function () {
  "use strict";

  var rowsEl = document.getElementById("class-rows");
  var statusEl = document.getElementById("class-status");
  if (!rowsEl) return;

  var builds = typeof BUILDS === "undefined" ? null : BUILDS;
  var order = typeof CLASS_ORDER === "undefined" ? null : CLASS_ORDER;

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function say(text) {
    if (statusEl) statusEl.textContent = text;
  }

  function fail(text) {
    rowsEl.textContent = "";
    var tr = el("tr");
    var td = el("td", "muted", text);
    td.colSpan = 7;
    tr.appendChild(td);
    rowsEl.appendChild(tr);
  }

  if (!builds || !order || !order.length) {
    fail("The build data did not load. Reload the page, or open a build page for the same numbers.");
    return;
  }

  /* The words app.js uses on the build cards, so a rating reads the same here. */
  function gearLabel(value) {
    if (value <= 2) return "Minimal gear";
    if (value === 3) return "Medium gear";
    return "High gear";
  }

  function onlineLabel(level) {
    return level <= 1 ? "Level 1" : "Level " + level;
  }

  function score(value) {
    return value + " of 5";
  }

  function best(list, pick) {
    var found = list[0];
    list.forEach(function (b) {
      if (pick(b, found)) found = b;
    });
    return found;
  }

  function buildLink(b) {
    var a = el("a", null, b.name);
    a.href = "build.html?b=" + encodeURIComponent(b.id);
    return a;
  }

  function rowFor(cls) {
    var own = builds.filter(function (b) { return b.class === cls; });
    if (!own.length) {
      var blank = el("tr");
      var head = el("th", "class-name");
      head.scope = "row";
      head.textContent = cls;
      blank.appendChild(head);
      var none = el("td", "muted", "No build yet.");
      none.colSpan = 6;
      blank.appendChild(none);
      return blank;
    }

    var solo = best(own, function (b, f) { return b.solo.rating > f.solo.rating; });
    var power = best(own, function (b, f) { return b.power > f.power; });
    var cheap = best(own, function (b, f) { return b.gearNeed < f.gearNeed; });
    var early = best(own, function (b, f) { return b.onlineBy < f.onlineBy; });

    var tr = el("tr");
    tr.dataset.class = cls;

    /* Class: a link into that class's path on /start. */
    var th = el("th", "class-name");
    th.scope = "row";
    var link = el("a", null, cls);
    link.href = "start.html?c=" + encodeURIComponent(cls);
    th.appendChild(link);
    tr.appendChild(th);

    /* Builds: one link each. */
    var buildsCell = el("td", "class-builds");
    own.forEach(function (b, i) {
      if (i) buildsCell.appendChild(el("span", "class-sep", " · "));
      buildsCell.appendChild(buildLink(b));
    });
    tr.appendChild(buildsCell);

    /* Best solo rating, with the build that earns it and its own note. */
    var soloCell = el("td", "class-score");
    soloCell.appendChild(el("span", "class-num", score(solo.solo.rating)));
    soloCell.appendChild(el("span", "class-sub", solo.name));
    if (solo.solo.note) soloCell.appendChild(el("span", "class-note", solo.solo.note));
    tr.appendChild(soloCell);

    tr.appendChild(el("td", "class-score", score(power.power)));
    tr.appendChild(el("td", null, gearLabel(cheap.gearNeed)));
    tr.appendChild(el("td", null, onlineLabel(early.onlineBy)));
    tr.appendChild(el("td", "class-damage", own.reduce(function (types, b) {
      b.damage.forEach(function (t) {
        if (types.indexOf(t) === -1) types.push(t);
      });
      return types;
    }, []).join(", ")));

    return tr;
  }

  rowsEl.textContent = "";
  order.forEach(function (cls) {
    rowsEl.appendChild(rowFor(cls));
  });

  /* The count of classes and builds comes from the data, not from the copy. */
  var classes = order.length;
  say(classes + " classes, " + builds.length + " builds, read from the build pages.");
})();
