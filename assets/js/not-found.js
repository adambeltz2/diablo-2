/* The search box on the 404 page.
   It reads the same search-index.json the header uses, so a mistyped address
   still lands somewhere useful. No script tags are added to any other page, and
   nothing here runs if the file cannot be fetched: the links below the box stay
   as they are. */

(function () {
  "use strict";

  var input = document.getElementById("nf-input");
  var list = document.getElementById("nf-results");
  var status = document.getElementById("nf-status");
  if (!input || !list || !status) return;

  var index = null;
  var loading = false;

  function load() {
    if (index || loading) return;
    loading = true;
    fetch("/search-index.json")
      .then(function (response) {
        if (!response.ok) throw new Error("no index");
        return response.json();
      })
      .then(function (data) {
        index = (data && data.pages) || [];
        render();
      })
      .catch(function () {
        status.textContent = "Search is not available here. Use the links below.";
      })
      .then(function () {
        loading = false;
      });
  }

  function render() {
    var query = input.value.trim().toLowerCase();
    if (!index) return;
    if (!query) {
      list.innerHTML = "";
      status.textContent = index.length + " pages indexed.";
      return;
    }
    var words = query.split(/\s+/);
    var hits = index
      .map(function (page) {
        var hay = (page.title + " " + page.section + " " + (page.text || "")).toLowerCase();
        var score = 0;
        words.forEach(function (word) {
          if (page.title.toLowerCase().indexOf(word) !== -1) score += 3;
          else if (hay.indexOf(word) !== -1) score += 1;
        });
        return { page: page, score: score };
      })
      .filter(function (hit) {
        return hit.score > 0;
      })
      .sort(function (a, b) {
        return b.score - a.score;
      })
      .slice(0, 6);

    list.innerHTML = hits
      .map(function (hit) {
        var page = hit.page;
        var title = document.createElement("span");
        var link = document.createElement("a");
        link.href = page.url;
        title.textContent = page.title;
        var label = document.createElement("span");
        label.textContent = page.section;
        link.appendChild(title);
        link.appendChild(label);
        var item = document.createElement("li");
        item.appendChild(link);
        return item.outerHTML;
      })
      .join("");
    status.textContent = hits.length
      ? hits.length + (hits.length === 1 ? " page matches." : " pages match.")
      : "Nothing matches that. Try a class name, a runeword or a page from the list.";
  }

  input.addEventListener("focus", load);
  input.addEventListener("input", function () {
    load();
    render();
  });
})();
