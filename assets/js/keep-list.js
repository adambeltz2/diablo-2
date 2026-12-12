/* Solo self-found keep list on /build-planner.

   A tick list of the runes, gems and socketed bases the runewords on this site
   ask for. It is separate from the planner: its own storage key, its own
   markup, its own stylesheet. Nothing here touches the plan in the link. */

(function () {
  "use strict";

  var KEY = "metamoo.keep.v1";

  var GROUPS = [
    {
      legend: "Runes to keep",
      hint: "Each row names runewords from the runeword table that need that rune.",
      items: [
        { id: "tal", name: "Tal", note: "Stealth · Spirit · Insight · Pattern" },
        { id: "ral", name: "Ral", note: "Insight · Holy Thunder · Bramble" },
        { id: "ort", name: "Ort", note: "Lore · Spirit · Zephyr · Holy Thunder" },
        { id: "thul", name: "Thul", note: "Spirit · Treachery · Duress · Black" },
        { id: "amn", name: "Amn", note: "Spirit · Peace · Honor · Lawbringer" },
        { id: "sol", name: "Sol", note: "Lore · Insight · Fortitude · Harmony" },
        { id: "shael", name: "Shael", note: "Rhyme · Treachery · Duress · Crescent Moon" },
        { id: "dol", name: "Dol", note: "White · Fortitude · Silence · Chains of Honor" },
        { id: "hel", name: "Hel", note: "Lionheart · Obedience · Rift · Death" },
        { id: "io", name: "Io", note: "Black · White · Delirium · Dream" },
        { id: "lum", name: "Lum", note: "Smoke · Splendor · Lionheart · Oath" },
        { id: "ko", name: "Ko", note: "Wealth · Harmony · Lawbringer · Sanctuary" }
      ]
    },
    {
      legend: "Gems and skulls",
      hint: "The upgrade and socket recipes that use a gem, not the ones you sell.",
      items: [
        { id: "chipped-gems", name: "Chipped gems", note: "The low rune upgrades ask for them" },
        { id: "flawed-gems", name: "Flawed gems", note: "The middle rune upgrades ask for them" },
        { id: "flawless-gems", name: "Flawless gems", note: "The last rune upgrades ask for them" },
        { id: "perfect-gems", name: "Perfect gems", note: "Every crafting recipe uses one" },
        { id: "perfect-diamond", name: "Perfect diamond", note: "All resistance in a shield" },
        { id: "perfect-skull", name: "Perfect skull", note: "Replenish life in a helm" }
      ]
    },
    {
      legend: "Bases worth picking up",
      hint: "White and grey items with the sockets already cut, not magic finds.",
      items: [
        { id: "armour-2", name: "2-socket body armour", note: "Stealth" },
        { id: "armour-3", name: "3-socket body armour", note: "Treachery · Duress · Lionheart · Peace · Wealth" },
        { id: "armour-4", name: "4-socket body armour", note: "Chains of Honor · Fortitude · Bramble" },
        { id: "helm-2", name: "2-socket helm", note: "Lore · Nadir" },
        { id: "helm-3", name: "3-socket helm", note: "Delirium · Flickering Flame · Metamorphosis" },
        { id: "shield-2", name: "2-socket shield", note: "Rhyme · Splendor" },
        { id: "shield-4", name: "4-socket shield", note: "Spirit · Sanctuary" },
        { id: "sword-4", name: "4-socket sword", note: "Spirit" },
        { id: "sword-5", name: "5-socket sword or axe", note: "Grief · Death · Kingslayer" },
        { id: "polearm-4", name: "4-socket polearm", note: "Insight · Infinity" },
        { id: "polearm-5", name: "5-socket polearm", note: "Obedience" },
        { id: "bow-4", name: "4-socket bow", note: "Harmony · Faith · Ice" },
        { id: "claw-3", name: "3-socket claw", note: "Chaos · Pattern · Mosaic" }
      ]
    },
    {
      legend: "Uniques worth keeping",
      hint: "Each one is named on a build page or a guide, so a spare has a home.",
      items: [
        { id: "harlequin-crest", name: "Harlequin Crest", note: "Skills and magic find: the caster helm" },
        { id: "skin-vipermagi", name: "Skin of the Vipermagi", note: "Skills, cast rate and resistance in one body armour" },
        { id: "tal-rasha", name: "Tal Rasha's three pieces", note: "The magic find set: amulet, belt and armour" },
        { id: "maras", name: "Mara's Kaleidoscope", note: "Skills and all resistance on an amulet" },
        { id: "stone-of-jordan", name: "Stone of Jordan", note: "A skill and mana on a ring" },
        { id: "raven-frost", name: "Raven Frost", note: "Cannot be frozen, on a ring" },
        { id: "arachnid-mesh", name: "Arachnid Mesh", note: "Skills and cast rate on a belt" },
        { id: "razortail", name: "Razortail", note: "The javazon belt" },
        { id: "thundergods-vigor", name: "Thundergod's Vigor", note: "Lightning absorb on a belt" },
        { id: "gore-rider", name: "Gore Rider", note: "Crushing blow boots for melee" },
        { id: "draculs-grasp", name: "Dracul's Grasp", note: "Life Tap gloves: the Smiter's answer" },
        { id: "titans-revenge", name: "Titan's Revenge", note: "The javazon weapon" },
        { id: "andariels-visage", name: "Andariel's Visage", note: "Life leech and attack speed on a helm" },
        { id: "griffons-eye", name: "Griffon's Eye", note: "The lightning helm" }
      ]
    }
  ];

  var root = document.getElementById("keep-list");
  if (!root) return;

  var groupsEl = document.getElementById("keep-groups");
  var statusEl = document.getElementById("keep-status");
  var clearEl = document.getElementById("keep-clear");
  if (!groupsEl || !statusEl || !clearEl) return;

  var all = [];
  GROUPS.forEach(function (group, gi) {
    group.items.forEach(function (item) {
      all.push({ key: gi + ":" + item.id, id: item.id, input: null });
    });
  });

  function load() {
    var raw;
    try {
      raw = JSON.parse(window.localStorage.getItem(KEY) || "{}");
    } catch (err) {
      raw = {};
    }
    return raw && typeof raw === "object" ? raw : {};
  }

  function save(state) {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(state));
    } catch (err) {
      /* A full or blocked store leaves the ticks on the page and nothing else. */
    }
  }

  var state = load();

  function marked() {
    var total = 0;
    all.forEach(function (entry) {
      if (entry.input && entry.input.checked) total += 1;
    });
    return total;
  }

  function updateStatus() {
    var count = marked();
    var total = all.length;
    var text = count + " of " + total + " marked.";
    if (count === total) text = "All " + total + " marked.";
    else if (count === 0) text = "Nothing marked yet — " + total + " items in the list.";
    statusEl.textContent = text;
  }

  function buildGroup(group, gi) {
    var box = document.createElement("fieldset");
    box.className = "keep-group";

    var legend = document.createElement("legend");
    legend.textContent = group.legend;
    box.appendChild(legend);

    var hint = document.createElement("p");
    hint.className = "keep-hint";
    hint.textContent = group.hint;
    box.appendChild(hint);

    var list = document.createElement("ul");

    group.items.forEach(function (item) {
      var key = gi + ":" + item.id;
      var li = document.createElement("li");

      var label = document.createElement("label");
      label.className = "keep-item";
      label.setAttribute("for", "keep-" + item.id);

      var input = document.createElement("input");
      input.type = "checkbox";
      input.id = "keep-" + item.id;
      input.checked = state[key] === true;
      input.addEventListener("change", function () {
        if (input.checked) state[key] = true;
        else delete state[key];
        save(state);
        updateStatus();
      });

      var text = document.createElement("span");
      text.className = "keep-text";

      var name = document.createElement("span");
      name.className = "keep-name";
      name.textContent = item.name;

      var note = document.createElement("span");
      note.className = "keep-note";
      note.textContent = item.note;

      text.appendChild(name);
      text.appendChild(note);
      label.appendChild(input);
      label.appendChild(text);
      li.appendChild(label);
      list.appendChild(li);

      all.forEach(function (entry) {
        if (entry.key === key) entry.input = input;
      });
    });

    box.appendChild(list);
    return box;
  }

  GROUPS.forEach(function (group, gi) {
    groupsEl.appendChild(buildGroup(group, gi));
  });

  clearEl.addEventListener("click", function () {
    state = {};
    save(state);
    all.forEach(function (entry) {
      if (entry.input) entry.input.checked = false;
    });
    updateStatus();
    clearEl.focus();
  });

  updateStatus();
})();
