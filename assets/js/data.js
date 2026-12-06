/* ============================================================
   THE HORADRIC CODEX — content layer
   A fan reference for Diablo II: Resurrected.
   ============================================================ */

const BUILDS = [
  {
    id: "hammerdin",
    name: "Hammerdin",
    class: "Paladin",
    archetype: "Magic caster",
    damage: ["Magic"],
    power: 5,
    gearNeed: 2,
    onlineBy: 24,
    solo: { rating: 5, note: "The best solo all-rounder: two Spirit bases and a sunder charm, all findable offline." },
    summary:
      "Blessed Hammers that almost nothing resists, the tankiest shield in the game, and a build that farms every corner of Sanctuary.",
    overview:
      "Blessed Hammer throws a spinning hammer that damages everything it passes through, and it deals magic damage — the least resisted type in the game. Concentration is the only aura that buffs it, so the rest of the tree is pure synergy: Blessed Aim and Vigor each add damage per point. Add Enigma and you have the fastest, safest all-round farmer in D2R.",
    skills: [
      { name: "Blessed Hammer", pts: "20", note: "Your damage. It pierces, so it hits every monster in the spiral." },
      { name: "Concentration", pts: "20", note: "The only aura that increases hammer damage. Keep it on." },
      { name: "Blessed Aim", pts: "20", note: "Synergy — raw hammer damage per point." },
      { name: "Vigor", pts: "20", note: "Synergy damage plus faster movement." },
      { name: "Holy Shield", pts: "1–10", note: "Block chance and defence. Dump spare points here." },
      { name: "Redemption", pts: "1", note: "Free life and mana from corpses — solves sustain entirely." },
      { name: "Smite / Charge", pts: "1 each", note: "Boss utility and mobility." }
    ],
    gear: {
      starter: [
        "Spirit sword (Tal Thul Ort Amn) in a Crystal Sword",
        "Spirit shield in a Monarch — 156 Strength, but the 35% FCR is worth it",
        "Lore (Ort Sol) or any +skills circlet",
        "Stealth (Tal Eth) for 25% FCR until Vipermagi",
        "FCR rings and amulet to reach 75%"
      ],
      mid: [
        "Heart of the Oak (Ko Vex Pul Thul)",
        "Skin of the Vipermagi or Skullder's Ire",
        "Harlequin Crest",
        "Arachnid Mesh",
        "Mara's Kaleidoscope",
        "Two Stone of Jordan",
        "Magefist",
        "War Traveler"
      ],
      endgame: [
        "Enigma (Jah Ith Ber) — the build changes completely",
        "Heart of the Oak + a 35% FCR Spirit Monarch",
        "Harlequin Crest (Ist)",
        "Arachnid Mesh / Mara's / 2× Stone of Jordan",
        "Magefist, War Traveler",
        "Black Cleft sunder + Gheed's + combat skillers",
        "Call to Arms + Spirit on swap"
      ]
    },
    stats: {
      plan: "156 Strength for a Monarch, then everything into Vitality.",
      note: "Base Dexterity and Energy. Respec out of early Strength once Enigma's +Strength covers the shield."
    },
    breakpoints: [
      { label: "FCR", value: "125% → 9 frames (75% → 10)" },
      { label: "FHR", value: "86% → 4 frames" },
      { label: "Block", value: "75% with Holy Shield" }
    ],
    playstyle: [
      "Teleport above and to the right of a pack, then hold Blessed Hammer — the spiral sweeps through them.",
      "Keep Concentration for damage and Redemption for sustain, swapping as needed.",
      "Hammers pierce: stack monsters by kiting them into a doorway or corner.",
      "On bosses, stand close and let the spiral land — it hits more often than it looks like it should."
    ],
    pros: ["Magic damage is resisted by almost nothing", "Cheap to get farming", "Extremely tanky with Holy Shield", "Great at keys, Chaos, Terror Zones and cows"],
    cons: ["The hammer spiral takes practice", "Wants Enigma before it feels fast", "Magic immunes need a Black Cleft"],
    tips: ["Hammers spawn on your left and travel up-left — position accordingly.", "A 35% FCR Spirit Monarch frees up a ring slot."]
  },
  {
    id: "blizzard",
    name: "Blizzard Sorceress",
    class: "Sorceress",
    archetype: "Cold caster",
    damage: ["Cold"],
    power: 5,
    gearNeed: 2,
    onlineBy: 24,
    solo: { rating: 5, note: "Solo from the first Countess run. Insight on a mercenary is the only thing you have to find." },
    summary:
      "Cold Mastery strips resistance for free, so Blizzard deletes whole screens on a shoestring budget. The classic first farmer.",
    overview:
      "Blizzard drops a field of overlapping shards, and Cold Mastery subtracts from enemy cold resistance before anything else. That is why a sorceress with points there keeps killing cold-immune monsters the moment a Cold Rupture sunder is in her inventory. Static Field does the heavy lifting on bosses and Teleport does everything else.",
    skills: [
      { name: "Blizzard", pts: "20", note: "Area damage. Cast, reposition, repeat." },
      { name: "Cold Mastery", pts: "20", note: "-X% enemy cold resistance. Aim for roughly -150% total." },
      { name: "Ice Blast", pts: "20", note: "Main synergy and a strong single-target filler." },
      { name: "Glacial Spike", pts: "20", note: "Synergy, plus a freeze for dangerous packs." },
      { name: "Ice Bolt", pts: "20", note: "Remaining points as synergy." },
      { name: "Teleport / Static Field / Frozen Armor", pts: "1 each", note: "Non-negotiable utility." },
      { name: "Warmth", pts: "1", note: "Mana regen; let your merc's Insight do the rest." }
    ],
    gear: {
      starter: [
        "Stealth (Tal Eth) plus FCR rings to 63%",
        "Lore (Ort Sol) helm",
        "Spirit sword + any FCR shield",
        "Insight merc (Ral Tir Tal Sol) for unlimited mana"
      ],
      mid: [
        "The Oculus or Heart of the Oak",
        "Spirit Monarch",
        "Tal Rasha's three-piece set (huge magic find)",
        "Arachnid Mesh, Magefist",
        "Cold Rupture sunder"
      ],
      endgame: [
        "Death's Fathom",
        "Nightwing's Veil",
        "Enigma for Strength and comfort",
        "35% FCR Spirit Monarch",
        "Arachnid Mesh / Mara's / 2× Stone of Jordan",
        "Cold Rupture + cold skillers",
        "Call to Arms swap"
      ]
    },
    stats: {
      plan: "156 Strength for a Monarch, all else Vitality.",
      note: "Only move points into Energy if you are building around Energy Shield — see the Nova build."
    },
    breakpoints: [
      { label: "FCR", value: "105% → 8 frames (63% → 9)" },
      { label: "FHR", value: "86% → 7 frames (142% → 6)" },
      { label: "Watch out", value: "Lightning skills use a slower FCR table — sorceress numbers do not carry over." }
    ],
    playstyle: [
      "Teleport into a pack, drop Blizzard, step out while it lands.",
      "Ice Blast fills the gaps between casts.",
      "Static Field everything above half health before committing.",
      "Keep Frozen Armor up; it is free defence and a slow for melee attackers."
    ],
    pros: ["Enormous damage per point spent", "Cold Mastery handles most resistances alone", "Superb magic finder", "Cheap"],
    cons: ["Blizzard has a fixed landing pattern", "Squishy if you misposition", "Cold immunes before a sunder is equipped"],
    tips: ["Blizzard's shards fall in a fixed area in front of you — cast it where the pack will be, not where it is.", "Cold Rupture's resistance penalty means you need cold res elsewhere."]
  },
  {
    id: "nova",
    name: "Nova Sorceress",
    class: "Sorceress",
    archetype: "Lightning brawler",
    damage: ["Lightning"],
    power: 5,
    gearNeed: 5,
    onlineBy: 30,
    solo: { rating: 2, note: "A trade build in disguise. Without Crescent Moon and Infinity it is a lot of work for a solo run." },
    summary:
      "Nova hits everything around you at once. With Energy Shield and Infinity's Conviction it is one of the fastest clearers in D2R — and one of the flimsiest.",
    overview:
      "Nova is a point-blank ring of lightning, which means you have to stand in the pack. Energy Shield converts damage into mana, and Telekinesis makes that conversion cheap, so the whole build is a balancing act between life, mana and resistance. Once Infinity's Conviction lands, everything melts.",
    skills: [
      { name: "Nova", pts: "20", note: "Your damage, in every direction." },
      { name: "Lightning Mastery", pts: "20", note: "+% lightning damage." },
      { name: "Telekinesis", pts: "20", note: "Makes Energy Shield's mana cost manageable. Do not skip." },
      { name: "Energy Shield", pts: "1–20", note: "Absorbs damage into mana. The higher, the tankier." },
      { name: "Charged Bolt / Lightning", pts: "remaining", note: "Nova synergies once the essentials are done." },
      { name: "Static Field / Teleport / Warmth", pts: "1 each", note: "Core utility." },
      { name: "Frozen Armor", pts: "1", note: "Defence and a slow." }
    ],
    gear: {
      starter: [
        "Any +lightning skill gear and FCR to 63%",
        "Spirit sword and shield",
        "Insight merc — Energy Shield burns mana fast",
        "Crack of the Heavens sunder as soon as you can equip one"
      ],
      mid: [
        "Crescent Moon (Shael Um Tir) — the -35% enemy lightning res is enormous",
        "Skin of the Vipermagi",
        "Griffon's Eye",
        "Arachnid Mesh",
        "Magefist"
      ],
      endgame: [
        "Crescent Moon (or a lightning facet'd weapon)",
        "Griffon's Eye with a lightning facet",
        "Enigma",
        "Spirit Monarch",
        "Arachnid Mesh / Mara's / 2× Stone of Jordan",
        "Infinity on the mercenary — Conviction is the build",
        "Call to Arms swap"
      ]
    },
    stats: {
      plan: "Enough Strength for your shield (156 for a Monarch), then split Vitality and Energy.",
      note: "Energy Shield wants a large mana pool; with Call to Arms and Insight you can lean heavily into Energy."
    },
    breakpoints: [
      { label: "FCR (Nova)", value: "105% → 8 frames (63% → 9)" },
      { label: "FCR (Lightning)", value: "117% → 12 frames (194% → 11)" },
      { label: "Resistance", value: "Overstack — a Crack of the Heavens costs you 70–90% lightning res" }
    ],
    playstyle: [
      "Teleport onto the edge of a pack, Nova twice, teleport out.",
      "Keep Energy Shield and Frozen Armor refreshed after every fight.",
      "Static Field first on anything with a big health bar.",
      "Watch your mana, not your life — when mana hits zero, you are naked."
    ],
    pros: ["Screen-wide damage with no aiming", "Teleports and kills in the same motion", "Excellent key and Chaos runner"],
    cons: ["Very gear dependent", "Energy Shield collapses if mana is drained", "Sunder penalty hurts"],
    tips: ["Mana potions are part of the rotation, not a failure.", "Do not run Energy Shield without Telekinesis points."]
  },
  {
    id: "summoner",
    name: "Summoner Necromancer",
    class: "Necromancer",
    archetype: "Army commander",
    damage: ["Physical", "Fire"],
    power: 4,
    gearNeed: 1,
    onlineBy: 1,
    solo: { rating: 5, note: "The classic solo start: it clears Hell with zero gear and never needs a party." },
    summary:
      "A wall of skeletons, one curse, and Corpse Explosion. The safest, cheapest character in the game — and it only gets better with gear.",
    overview:
      "Raise Skeleton plus Skeleton Mastery gives you an army that scales with +skills, and Corpse Explosion turns the first kill into a chain reaction that clears the room. Amplify Damage doubles down on the physical half of that explosion. The build can clear Hell in rags, then grows into a Beast-wielding general.",
    skills: [
      { name: "Raise Skeleton", pts: "20", note: "Your army. More skeletons than you think you need." },
      { name: "Skeleton Mastery", pts: "20", note: "Damage and life for every minion." },
      { name: "Corpse Explosion", pts: "20", note: "The real damage spell. Radius matters." },
      { name: "Amplify Damage", pts: "1+", note: "Doubles the physical half of Corpse Explosion." },
      { name: "Summon Resist / Decrepify", pts: "1 each", note: "Minion survivability and boss control." },
      { name: "Clay Golem / Golem Mastery", pts: "1 each", note: "A body that soaks hits for you." },
      { name: "Revive", pts: "1", note: "Free extra bodies from whatever you just killed." }
    ],
    gear: {
      starter: [
        "Lore (Ort Sol) and a +skills wand",
        "Spirit sword",
        "Any +summoning amulet and rings",
        "Smoke (Nef Lum) once resistances hurt"
      ],
      mid: [
        "Arm of King Leoric",
        "Homunculus or Spirit shield",
        "Skin of the Vipermagi",
        "Arachnid Mesh",
        "Marrowwalk? No — War Traveler, and a +skills amulet"
      ],
      endgame: [
        "Beast (Ber Tir Um Mal Lum) for Fanaticism on the army",
        "Enigma",
        "Harlequin Crest",
        "Homunculus or Spirit Monarch",
        "Arachnid Mesh / Mara's / 2× Stone of Jordan",
        "Call to Arms swap"
      ]
    },
    stats: {
      plan: "Enough Strength for gear, everything else Vitality.",
      note: "You never need Dexterity or Energy — your mana comes from Insight or a mercenary."
    },
    breakpoints: [
      { label: "FCR", value: "75% → 10 frames (125% → 9)" },
      { label: "FHR", value: "86% → 6 frames" },
      { label: "Priority", value: "+skills above all else" }
    ],
    playstyle: [
      "Raise your army before you move; never walk into a room with three skeletons.",
      "Curse the pack with Amplify Damage, then let the army make the first corpse.",
      "Corpse Explosion from the first kill outward — it chains.",
      "Recast Decrepify on bosses so your army actually connects."
    ],
    pros: ["Cheapest Hell-viable build in the game", "Almost impossible to die if you position well", "Corpse Explosion clears screens", "Great with zero gear"],
    cons: ["Slow to start every game (raising the army)", "Minions block doorways", "Less impressive single-target damage"],
    tips: ["Corpse Explosion is half fire, half physical — Amplify Damage and Lower Resist both help it.", "Keep a spare set of skeletons' worth of corpses by not over-clearing corridors."]
  },
  {
    id: "poison-nova",
    name: "Poison Nova Necromancer",
    class: "Necromancer",
    archetype: "Poison caster",
    damage: ["Poison"],
    power: 4,
    gearNeed: 4,
    onlineBy: 30,
    solo: { rating: 3, note: "Solo-viable, but Death's Web is a long self-found hunt. Expect to farm it with a second character." },
    summary:
      "Lower Resist, then a nova of poison that ticks through whole packs. Slow to kill, fast to clear, and it ignores most immunities with a sunder.",
    overview:
      "Poison Nova applies a stacking damage-over-time ring around you, and Lower Resist plus -% enemy poison resistance turns it into a screen clearer. Death's Web is the single biggest upgrade in the build; before that it is a patient, methodical farmer. Corpse Explosion still finishes the job.",
    skills: [
      { name: "Poison Nova", pts: "20", note: "Your main spell. Refreshes as you recast." },
      { name: "Poison Explosion", pts: "20", note: "Synergy, and a decent area nuke itself." },
      { name: "Poison Dagger", pts: "20", note: "Synergy — the points are not wasted." },
      { name: "Lower Resist", pts: "1+", note: "Cuts poison resistance and helps Corpse Explosion's fire half." },
      { name: "Corpse Explosion", pts: "20", note: "Finishes packs and clears corpses." },
      { name: "Summon Resist / Clay Golem", pts: "1 each", note: "A little safety." }
    ],
    gear: {
      starter: [
        "Any +poison and bone wand and shield",
        "Lore, Stealth, +skills amulet",
        "Rotting Fissure sunder",
        "Insight merc for mana"
      ],
      mid: [
        "Trang-Oul's Avatar three-piece for the -% enemy poison resistance",
        "Bramble (Ral Ohm Sur Eth) if you can afford the runes",
        "Harlequin Crest",
        "Arachnid Mesh"
      ],
      endgame: [
        "Death's Web (-40–50% enemy poison resistance)",
        "Bramble",
        "Enigma",
        "Trang-Oul's pieces or Harlequin Crest",
        "Arachnid Mesh / Mara's / 2× Stone of Jordan",
        "Poison and bone skillers"
      ]
    },
    stats: {
      plan: "Strength for gear, rest Vitality.",
      note: "Poison damage does not care about your cast rate as much as other casters — but FCR still smooths the rotation."
    },
    breakpoints: [
      { label: "FCR", value: "75% → 10 frames (125% → 9)" },
      { label: "FHR", value: "86% → 6 frames" },
      { label: "Key stat", value: "-% enemy poison resistance" }
    ],
    playstyle: [
      "Lower Resist the pack, then walk into it and Nova.",
      "Let the poison tick while you reposition — you do not need to stand still.",
      "Corpse Explosion the first body to accelerate the clear.",
      "Against single bosses, stack poison and let Corpse Explosion fill the gaps."
    ],
    pros: ["Ignores most immunities with a sunder", "Damage keeps ticking while you move", "Strong in dense areas like Chaos and cows"],
    cons: ["Gear hungry for real damage", "Feels slow next to a sorceress", "Poison does not stack from the same source"],
    tips: ["Death's Web before anything else — it is worth more than every other slot combined.", "Trang-Oul's three-piece is the cheapest source of -% enemy poison res."]
  },
  {
    id: "whirlwind",
    name: "Whirlwind Barbarian",
    class: "Barbarian",
    archetype: "Melee blender",
    damage: ["Physical"],
    power: 4,
    gearNeed: 4,
    onlineBy: 30,
    solo: { rating: 3, note: "Grief is the build. Solo, expect a long stretch with Oath before it feels good." },
    summary:
      "Spin through packs with two big weapons and let Crushing Blow and leech do the rest. The most satisfying melee build in the game.",
    overview:
      "Whirlwind hits everything you pass through, and its attack speed comes from the weapon, not from gear. That makes weapon choice everything: a fast base with high damage beats a slow one with a bigger number. Battle Orders keeps you and your mercenary alive, and Find Item turns every corpse into a second roll.",
    skills: [
      { name: "Whirlwind", pts: "20", note: "Your attack. Move through packs, not into them." },
      { name: "Sword Mastery", pts: "20", note: "Or axe/mace — match your weapon." },
      { name: "Battle Orders", pts: "20", note: "Life and mana for you and the mercenary." },
      { name: "Shout", pts: "20", note: "Defence. Boring, excellent." },
      { name: "Find Item", pts: "1+", note: "Second drop roll on every corpse." },
      { name: "Berserk / Natural Resistance", pts: "1+", note: "Physical immunes and resistances." },
      { name: "Battle Command / Increased Speed", pts: "1 each", note: "Free stats and pace." }
    ],
    gear: {
      starter: [
        "Any high-damage elite two-hander",
        "Lionheart (Hel Lum Fal) or Smoke (Nef Lum)",
        "Angelic ring and amulet for attack rating",
        "Life leech wherever you can find it"
      ],
      mid: [
        "Oath (Shael Pul Mal Lum) in an ethereal elite sword",
        "Duress (Shael Um Thul)",
        "Arreat's Face",
        "String of Ears, Gore Rider",
        "Raven Frost, Highlord's Wrath"
      ],
      endgame: [
        "Grief (Eth Tir Lo Mal Ral) Phase Blade",
        "Second Grief, or Stormshield for safety",
        "Fortitude (El Sol Dol Lo)",
        "Arreat's Face or Guillaume's Face",
        "Highlord's / Raven Frost / String of Ears / Gore Rider / Laying of Hands",
        "Bone Break sunder + CTA"
      ]
    },
    stats: {
      plan: "Enough Strength and Dexterity for your gear, everything else Vitality.",
      note: "Attack rating matters — Highlord's, Raven Frost and Angelic pieces all help more than they look."
    },
    breakpoints: [
      { label: "Attack speed", value: "Whirlwind counts IAS on the weapon only — off-weapon IAS does nothing" },
      { label: "FHR", value: "48% → 5 frames (86% → 4)" },
      { label: "Weapon", value: "Phase Blade is the usual endgame base because of its base speed" }
    ],
    playstyle: [
      "Click past a pack rather than into it — Whirlwind hits on the way through.",
      "Keep Battle Orders and Battle Command up at all times.",
      "Berserk physical immunes, or let the mercenary handle them.",
      "Find Item every council and champion corpse."
    ],
    pros: ["Huge area melee damage", "Very tanky with Battle Orders", "Find Item adds real value", "Grief is a single-item power spike"],
    cons: ["Weapon-dependent to a fault", "Struggles with physical immunes", "Melee means taking hits"],
    tips: ["Grief's flat damage is why it beats weapons with bigger listed numbers.", "Two Griefs is not a meme — it genuinely doubles your output."]
  },
  {
    id: "trav-barb",
    name: "Travincal Gold Barb",
    class: "Barbarian",
    archetype: "Target farmer",
    damage: ["Physical", "Magic"],
    power: 4,
    gearNeed: 3,
    onlineBy: 30,
    solo: { rating: 4, note: "The best self-found income in the game once Grief exists; until then it is a slow Council killer." },
    summary:
      "Berserk the High Council, hork the corpses, count your gold. The most efficient rune and jewelry farm in the game once it is set up.",
    overview:
      "Travincal's council drops runes and jewelry at a rate nothing else matches for the time invested, and Find Item gives you a second roll on every body. Berserk converts your physical damage into magic, which is exactly what you want against the council's resistances — but it also means no life leech, so you build around gold find and defence instead.",
    skills: [
      { name: "Berserk", pts: "20", note: "Magic damage, ignores physical resistance, cannot leech." },
      { name: "Find Item", pts: "20", note: "The point of the build. Hork everything." },
      { name: "Battle Orders", pts: "20", note: "Survivability for a build with no leech." },
      { name: "Shout / Iron Skin", pts: "remaining", note: "Defence while Berserk has your guard down." },
      { name: "Natural Resistance", pts: "1+", note: "The council casts a lot of elemental damage." },
      { name: "Battle Command / Increased Speed", pts: "1 each", note: "Stats and pace." }
    ],
    gear: {
      starter: [
        "Any high-damage weapon and a shield",
        "Smoke or Lionheart",
        "Gold find rings and amulet",
        "Gheed's Fortune as soon as you find one"
      ],
      mid: [
        "Grief (Eth Tir Lo Mal Ral) Phase Blade",
        "Stormshield (Um)",
        "Wealth (Lem Ko Tir)",
        "Goldwrap, Chance Guards",
        "Two Dwarf Star"
      ],
      endgame: [
        "Grief Phase Blade + Stormshield",
        "Enigma for the Strength and mobility",
        "Wealth or Enigma depending on the run",
        "Goldwrap, Chance Guards, Crown of Thieves",
        "2× Dwarf Star, Gheed's Fortune",
        "War Traveler or Infernostride"
      ]
    },
    stats: {
      plan: "Strength and Dexterity for gear, rest Vitality.",
      note: "Gold find and magic find are the real stats here; survivability comes from Battle Orders and the shield."
    },
    breakpoints: [
      { label: "FCR", value: "Only matters if you use Enigma to reposition — 63% is plenty" },
      { label: "FHR", value: "48% → 5 frames" },
      { label: "Find Item", value: "Level 20+ before +skills" }
    ],
    playstyle: [
      "Enter Travincal, Battle Orders, then Berserk the council down one at a time.",
      "Hork every corpse with Find Item before leaving.",
      "Do not stand in the middle of the pack — the council hits hard.",
      "Reset the game and repeat; the value is in the repetition."
    ],
    pros: ["Best rune and jewelry income per hour", "Short, repeatable runs", "Find Item doubles your rolls"],
    cons: ["Berserk cannot leech life", "Gear dependent for speed", "Boring by design"],
    tips: ["Gold find pays for gambling, which is where the real jewelry comes from.", "A Nature's Peace stops corpses from being raised by the council."]
  },
  {
    id: "javazon",
    name: "Lightning Javazon",
    class: "Amazon",
    archetype: "Lightning ranged",
    damage: ["Lightning", "Physical"],
    power: 5,
    gearNeed: 3,
    onlineBy: 30,
    solo: { rating: 4, note: "Titan's is target-farmable and Razortail is cheap; a strong solo pick from Nightmare onward." },
    summary:
      "Lightning Fury turns one javelin into a screen-wide chain. With pierce and Conviction, nothing survives the first throw.",
    overview:
      "Lightning Fury releases bolts that fan out and multiply every time they pierce a monster, so pierce is damage. Charged Strike handles bosses and single targets. The build needs very little to start and scales hard with Griffon's Eye and Infinity on the mercenary.",
    skills: [
      { name: "Lightning Fury", pts: "20", note: "Main clear. Bolts multiply on pierce." },
      { name: "Charged Strike", pts: "20", note: "Boss and single-target damage." },
      { name: "Lightning Bolt", pts: "20", note: "Synergy." },
      { name: "Power Strike", pts: "20", note: "Synergy." },
      { name: "Pierce", pts: "1+", note: "Every point of pierce is more Lightning Fury bolts." },
      { name: "Valkyrie / Decoy", pts: "1 each", note: "A tank that is not you." },
      { name: "Dodge / Avoid / Evade", pts: "1 each", note: "Cheap survivability." }
    ],
    gear: {
      starter: [
        "Titan's Revenge (exceptional is fine)",
        "Spirit shield or any +skills shield",
        "Lore and a +javelin amulet",
        "Razortail as soon as you can wear it"
      ],
      mid: [
        "Titan's Revenge (upgraded)",
        "Spirit Monarch",
        "Razortail",
        "Thundergod's Vigor",
        "2/20 javelin gloves"
      ],
      endgame: [
        "Thunderstroke or upgraded Titan's Revenge",
        "Griffon's Eye",
        "Enigma",
        "Spirit Monarch",
        "Razortail / Thundergod's Vigor",
        "2× Stone of Jordan, Mara's",
        "2/20 gloves, Gore Rider",
        "Crack of the Heavens sunder, Infinity mercenary"
      ]
    },
    stats: {
      plan: "Enough Strength for a Monarch, enough Dexterity for max block if you want it, rest Vitality.",
      note: "Attack rating is largely irrelevant — Lightning Fury and Charged Strike do not check it the usual way."
    },
    breakpoints: [
      { label: "Pierce", value: "Razortail plus one point in Pierce gets you to ~100%" },
      { label: "IAS", value: "Depends on the javelin — check a calculator for your exact base" },
      { label: "FCR", value: "Only for Teleport; 68–99% is comfortable" }
    ],
    playstyle: [
      "Throw Lightning Fury into the thickest part of a pack and let the bolts chain.",
      "Charged Strike bosses — it stacks bolts into a single target.",
      "Keep a Valkyrie between you and the pack.",
      "Teleport with Enigma only when you can afford to be out of position."
    ],
    pros: ["Best area clear in the game against packs", "Cheap to start", "Strong against bosses with Charged Strike"],
    cons: ["Lightning immunes before Infinity", "Pierce-dependent", "Mana hungry"],
    tips: ["Pierce is a damage stat for this build, not a utility stat.", "Crack of the Heavens plus Infinity handles almost every lightning immune."]
  },
  {
    id: "bowazon",
    name: "Physical Bowazon",
    class: "Amazon",
    archetype: "Physical ranged",
    damage: ["Physical"],
    power: 4,
    gearNeed: 5,
    onlineBy: 24,
    solo: { rating: 2, note: "Solo this because you love it. Faith is a huge self-found project and nothing else comes close." },
    summary:
      "Strafe and Multi Shot with Faith's Fanaticism. Expensive, stylish, and genuinely strong once the bow is finished.",
    overview:
      "A physical bowazon lives and dies by her bow. Faith brings Fanaticism and a huge damage jump; before that you are plinking. Strafe handles packs, Multi Shot handles crowds, and Guided Arrow is your boss answer. Amplify Damage from Atma's Scarab is the quiet hero of the build.",
    skills: [
      { name: "Strafe", pts: "20", note: "Your main attack. Locks onto everything nearby." },
      { name: "Multi Shot", pts: "20", note: "Crowd clear, and it pierces." },
      { name: "Guided Arrow", pts: "20", note: "Boss damage that cannot miss." },
      { name: "Penetrate", pts: "20", note: "Attack rating — you need it." },
      { name: "Pierce", pts: "1+", note: "More targets per arrow." },
      { name: "Valkyrie / Decoy", pts: "1 each", note: "A tank and a decoy." },
      { name: "Critical Strike", pts: "1+", note: "Double damage chance." }
    ],
    gear: {
      starter: [
        "Any elite bow",
        "Treachery (Shael Thul Lem) for 45% IAS",
        "Laying of Hands",
        "Razortail"
      ],
      mid: [
        "Harmony (Tir Ith Sol Ko) or a good rare bow",
        "Duress",
        "Andariel's Visage",
        "Razortail, Gore Rider",
        "Raven Frost"
      ],
      endgame: [
        "Faith (Ohm Jah Lem Eld) in a Grand Matron Bow",
        "Fortitude (El Sol Dol Lo)",
        "Andariel's Visage with an IAS jewel",
        "Atma's Scarab",
        "Razortail, Laying of Hands, Gore Rider",
        "Raven Frost and a dual-leech ring"
      ]
    },
    stats: {
      plan: "Enough Strength and Dexterity for gear, then Vitality.",
      note: "Dexterity adds damage to bows — some players lean into it, but survival usually wins."
    },
    breakpoints: [
      { label: "IAS", value: "Weapon-base dependent; check the table for your bow before buying jewels" },
      { label: "Attack rating", value: "Penetrate + Raven Frost + Angelic pieces early" },
      { label: "Note", value: "Fanaticism from Faith changes your breakpoints entirely" }
    ],
    playstyle: [
      "Strafe into packs from max range; you are not built to be hit.",
      "Multi Shot for dense groups and corridors.",
      "Guided Arrow for bosses and anything that runs.",
      "Let the Valkyrie and mercenary hold the line."
    ],
    pros: ["Excellent single-target with Guided Arrow", "Safe at range", "Faith is one of the best items in the game"],
    cons: ["Very expensive to make good", "Attack rating problems early", "Physical immunes need Atma's or a sunder"],
    tips: ["Atma's Scarab's Amplify Damage proc is worth more than the stats it lists.", "Do not buy a Faith base without checking its IAS breakpoint first."]
  },
  {
    id: "trapper",
    name: "Lightning Trapper",
    class: "Assassin",
    archetype: "Trap layer",
    damage: ["Lightning", "Fire"],
    power: 4,
    gearNeed: 2,
    onlineBy: 24,
    solo: { rating: 5, note: "Traps need no gear and no attack rating. The cheapest solo Hell clearer after the summoner." },
    summary:
      "Five sentries doing your damage while you stand somewhere safe. Cheap, safe and quietly one of the best farmers in the game.",
    overview:
      "Lightning Sentry does the work, Death Sentry turns corpses into explosions, and Cloak of Shadows removes the danger from archers. You never have to aim. Traps count as minions for sunder purposes, which is why a Crack of the Heavens fixes the build's only real weakness.",
    skills: [
      { name: "Lightning Sentry", pts: "20", note: "Your damage. Five at a time." },
      { name: "Death Sentry", pts: "20", note: "Corpse explosions that chain." },
      { name: "Charged Bolt Sentry", pts: "20", note: "Synergy." },
      { name: "Shock Web", pts: "20", note: "Synergy." },
      { name: "Fire Blast", pts: "20", note: "Synergy and a fire option." },
      { name: "Cloak of Shadows", pts: "1+", note: "Blinds and lowers enemy defence." },
      { name: "Mind Blast / Fade / Shadow Master", pts: "1 each", note: "Crowd control and safety." }
    ],
    gear: {
      starter: [
        "Spirit sword + any +traps shield",
        "Lore, Stealth",
        "Any +trap skills claws",
        "Insight merc for mana"
      ],
      mid: [
        "Dual +trap claws or Spirit sword and shield",
        "Treachery (Shael Thul Lem)",
        "Harlequin Crest",
        "Arachnid Mesh",
        "Crack of the Heavens sunder"
      ],
      endgame: [
        "Dual Plague claws (Cham Shael Um) for the Cleansing aura",
        "Enigma",
        "Griffon's Eye",
        "Arachnid Mesh / Mara's / 2× Stone of Jordan",
        "Magefist",
        "Infinity mercenary"
      ]
    },
    stats: {
      plan: "Enough Strength and Dexterity for claws, rest Vitality.",
      note: "You need almost no attack rating — traps do not miss."
    },
    breakpoints: [
      { label: "FCR", value: "102% → 10 frames (65% → 11)" },
      { label: "FHR", value: "48% → 5 frames (86% → 4)" },
      { label: "Traps", value: "Five sentries is the cap — recast as they expire" }
    ],
    playstyle: [
      "Lay five Lightning Sentries where the pack will walk.",
      "Drop a Death Sentry on the first corpse and let it chain.",
      "Cloak of Shadows before you engage anything with ranged attackers.",
      "Mind Blast dangerous monsters to buy time."
    ],
    pros: ["Very cheap", "Extremely safe", "Traps do not care about attack rating", "Strong in Chaos and cows"],
    cons: ["Trap placement takes practice", "Lightning immunes before Infinity", "Less impressive against single bosses"],
    tips: ["Sunder charms work on traps — this is the build's biggest unlock.", "Death Sentry's corpse explosion also clears corpses the enemy could use."]
  },
  {
    id: "mosaic",
    name: "Mosaic Assassin",
    class: "Assassin",
    archetype: "Elemental melee",
    damage: ["Fire", "Cold", "Lightning"],
    power: 5,
    gearNeed: 4,
    onlineBy: 53,
    solo: { rating: 3, note: "Two Mosaics means Mal, Gul and Amn without trade — a real project, but it pays off enormously." },
    summary:
      "Two Mosaic claws keep every Martial Arts charge alive forever. All three elements at once, on every hit — the strongest melee build in D2R.",
    overview:
      "Mosaic's charge-keeping effect removes the one thing that held Martial Arts back: charges expiring. With Phoenix Strike, Claws of Thunder and Blades of Ice all stacked, every attack releases fire, cold and lightning at once, and the damage does not stop. It is expensive and deeply strange, and it deletes everything.",
    skills: [
      { name: "Phoenix Strike", pts: "20", note: "The core. Releases meteors, chain lightning and ice." },
      { name: "Claws of Thunder", pts: "20", note: "Lightning charges, and the nova is enormous." },
      { name: "Blades of Ice", pts: "20", note: "Cold charges and crowd control." },
      { name: "Fists of Fire", pts: "20", note: "Fire charges and area damage." },
      { name: "Claw Mastery", pts: "20", note: "Damage and attack rating." },
      { name: "Dragon Claw", pts: "1+", note: "Your finisher." },
      { name: "Burst of Speed / Shadow Master", pts: "1 each", note: "Speed and a tank." }
    ],
    gear: {
      starter: [
        "Two Mosaic (Mal Gul Amn) claws — everything else is secondary",
        "Any +martial arts claws as bases",
        "Treachery for IAS",
        "Laying of Hands"
      ],
      mid: [
        "Better Mosaic bases with +skill staffmods (Suwayyah, Scissors Suwayyah)",
        "Enigma",
        "Harlequin Crest",
        "Arachnid Mesh",
        "Gore Rider"
      ],
      endgame: [
        "Two Mosaic claws in elite bases with useful staffmods",
        "Enigma",
        "Griffon's Eye or Harlequin Crest",
        "Arachnid Mesh / Mara's / 2× Stone of Jordan",
        "Laying of Hands, Gore Rider",
        "Call to Arms swap"
      ]
    },
    stats: {
      plan: "Enough Strength and Dexterity for your claws, rest Vitality.",
      note: "Claw bases need enough Dexterity — check the base requirements before you commit."
    },
    breakpoints: [
      { label: "FCR", value: "102% → 10 frames for Teleport (65% → 11)" },
      { label: "IAS", value: "Burst of Speed covers most of it; claws are fast bases" },
      { label: "Charges", value: "Keep both claws equipped — that is what keeps charges alive" }
    ],
    playstyle: [
      "Build your charges with Phoenix Strike, then release with Dragon Claw.",
      "With two Mosaics, charges never expire — keep attacking and they refresh.",
      "Different charge levels release different effects; level 3 charges are the big ones.",
      "You are melee, so keep Burst of Speed and a Shadow Master up."
    ],
    pros: ["Absurd area damage in three elements", "No immunity problem worth mentioning", "Charges never expire with two Mosaics"],
    cons: ["Two Mosaic claws is a real cost", "Melee positioning", "Charge management has a learning curve"],
    tips: ["Mosaic is ladder-only to create in the current patch — check your season.", "Staffmods like +Phoenix Strike on the base are worth hunting."]
  },
  {
    id: "fury-druid",
    name: "Fury Druid",
    class: "Druid",
    archetype: "Werewolf melee",
    damage: ["Physical"],
    power: 4,
    gearNeed: 4,
    onlineBy: 30,
    solo: { rating: 3, note: "Needs a real weapon. Solo, Oath in an ethereal base will carry you a long way." },
    summary:
      "A werewolf with a very fast, very large axe. Fury hits five times a swing, and with the right weapon it is a top-tier melee build.",
    overview:
      "Fury attacks several times in a row against nearby enemies, so attack speed and life leech matter more than the damage number on the weapon. Werewolf and Lycanthropy give you the speed and life to stand in a pack, and Oak Sage raises everyone's health. It is a straightforward build that rewards a good weapon.",
    skills: [
      { name: "Fury", pts: "20", note: "Five-hit attack. Your whole build." },
      { name: "Werewolf", pts: "20", note: "Attack speed and attack rating in form." },
      { name: "Lycanthropy", pts: "20", note: "Life and duration." },
      { name: "Oak Sage", pts: "20", note: "A huge life pool for the whole party." },
      { name: "Feral Rage", pts: "1+", note: "Life leech and run speed." },
      { name: "Heart of Wolverine", pts: "1", note: "Damage and attack rating alternative." }
    ],
    gear: {
      starter: [
        "Any fast elite weapon",
        "Lionheart or Smoke",
        "Life leech rings",
        "Jalal's Mane when you find one"
      ],
      mid: [
        "Oath (Shael Pul Mal Lum) or a good elite rare",
        "Duress (Shael Um Thul)",
        "Jalal's Mane",
        "String of Ears, Gore Rider",
        "Raven Frost"
      ],
      endgame: [
        "Grief (Eth Tir Lo Mal Ral) Phase Blade",
        "Stormshield for safety, or a second damage source",
        "Fortitude (El Sol Dol Lo)",
        "Jalal's Mane or Guillaume's Face",
        "Highlord's Wrath, Raven Frost, String of Ears",
        "Gore Rider, Laying of Hands",
        "Bone Break sunder + CTA"
      ]
    },
    stats: {
      plan: "Strength and Dexterity for gear, rest Vitality.",
      note: "Wereform cannot cast — keep that in mind for curses, teleport and utility spells."
    },
    breakpoints: [
      { label: "Attack speed", value: "Comes from the weapon in wereform — off-weapon IAS is mostly wasted" },
      { label: "FHR", value: "Wolf form: 42% → 4 frames, 86% → 3" },
      { label: "Fury", value: "Five hits per swing at full synergy" }
    ],
    playstyle: [
      "Charge in behind the mercenary and hold Fury; it targets nearby enemies automatically.",
      "Keep Feral Rage stacks up for leech and speed.",
      "Recast Oak Sage when it dies — it will die.",
      "Against physical immunes, rely on a Bone Break sunder or the mercenary."
    ],
    pros: ["Very high sustained single-target damage", "Tanky with Oak Sage and leech", "Simple to play"],
    cons: ["Gear dependent for speed", "Cannot cast in wereform", "Physical immunes"],
    tips: ["Fury's damage is spread across five hits — attack speed is a direct damage multiplier.", "Grief's flat damage works on druids too."]
  },
  {
    id: "wind-druid",
    name: "Wind Druid",
    class: "Druid",
    archetype: "Elemental caster",
    damage: ["Physical", "Cold"],
    power: 4,
    gearNeed: 3,
    onlineBy: 24,
    solo: { rating: 4, note: "HOTO and Spirit are both craftable solo, and Tornado needs no sunder to work." },
    summary:
      "Tornado does physical damage, which almost nothing resists. Add Hurricane for chip damage and Cyclone Armor for safety.",
    overview:
      "Tornado is a physical-damage spell, so it ignores the elemental immunity problem entirely — a rare and valuable property. Hurricane adds cold damage around you and Cyclone Armor absorbs elemental hits. The build is durable, cheap-ish and excellent in Chaos Sanctuary.",
    skills: [
      { name: "Tornado", pts: "20", note: "Main damage, and it is physical." },
      { name: "Hurricane", pts: "20", note: "Cold damage aura around you, plus a synergy." },
      { name: "Twister", pts: "20", note: "Synergy." },
      { name: "Cyclone Armor", pts: "20", note: "Absorbs elemental damage. Very strong." },
      { name: "Oak Sage", pts: "1+", note: "More life for everyone." },
      { name: "Summon Grizzly", pts: "1", note: "A tank that also taunts." }
    ],
    gear: {
      starter: [
        "Spirit sword + Spirit shield",
        "Lore, Stealth",
        "+elemental skills amulet",
        "Insight merc"
      ],
      mid: [
        "Heart of the Oak (Ko Vex Pul Thul)",
        "Spirit Monarch",
        "Skin of the Vipermagi",
        "Arachnid Mesh",
        "Harlequin Crest"
      ],
      endgame: [
        "Heart of the Oak + Spirit Monarch",
        "Enigma",
        "Harlequin Crest",
        "Arachnid Mesh / Mara's / 2× Stone of Jordan",
        "Magefist, War Traveler",
        "Elemental skillers",
        "Call to Arms swap"
      ]
    },
    stats: {
      plan: "156 Strength for a Monarch, rest Vitality.",
      note: "Cyclone Armor makes you surprisingly durable — you do not need to over-invest in life."
    },
    breakpoints: [
      { label: "FCR", value: "99% → 11 frames (163% → 10)" },
      { label: "FHR", value: "99% → 6 frames (human form)" },
      { label: "Key point", value: "Tornado is physical — cold resistance does not stop it" }
    ],
    playstyle: [
      "Keep Hurricane up and Cyclone Armor refreshed before every pack.",
      "Cast Tornado slightly ahead of moving monsters — it travels.",
      "Use the Grizzly to hold a doorway or a dangerous unique.",
      "Recast Oak Sage as needed."
    ],
    pros: ["Physical damage from a caster", "Very durable with Cyclone Armor", "Cheap to gear compared to other casters"],
    cons: ["Tornado's path is awkward in corridors", "Lower ceiling than a sorceress", "Needs FCR to feel good"],
    tips: ["Tornado travels in a curve — aim just off-centre on moving targets.", "Cyclone Armor absorbs a fixed amount, so recast it constantly."]
  },
  {
    id: "smiter",
    name: "Smiter",
    class: "Paladin",
    archetype: "Boss killer",
    damage: ["Physical"],
    power: 3,
    gearNeed: 3,
    onlineBy: 30,
    solo: { rating: 4, note: "Black in a club is a solo Uber starter; Grief later. Slow at everything else." },
    summary:
      "Smite always hits, cannot be interrupted and triggers Crushing Blow on every swing. This is the build that kills the Ubers.",
    overview:
      "Smite is not a farming skill — it is a precision tool. It always hits, it stuns, and it carries Crushing Blow from your gear. Stack Crushing Blow and Open Wounds, keep Life Tap up, overstack resistances, and the three Uber bosses fall over. Outside of Ubers it is a slow clearer, which is fine.",
    skills: [
      { name: "Smite", pts: "20", note: "Always hits. Carries your Crushing Blow." },
      { name: "Holy Shield", pts: "20", note: "Block and defence — you are a shield." },
      { name: "Fanaticism", pts: "20", note: "Attack speed and damage." },
      { name: "Defiance", pts: "remaining", note: "Synergy for Holy Shield." },
      { name: "Zeal / Charge", pts: "1+", note: "Trash clearing and mobility." },
      { name: "Salvation / Resist Fire", pts: "1", note: "Resistance aura for Uber Mephisto." }
    ],
    gear: {
      starter: [
        "Any exceptional paladin shield with resists",
        "Black (Thul Io Nef) in a club — 40% Crushing Blow for nothing",
        "Smoke, Lore",
        "Resistance rings and amulet"
      ],
      mid: [
        "Grief (Eth Tir Lo Mal Ral) Phase Blade",
        "Herald of Zakarum or Spirit",
        "Guillaume's Face",
        "Dracul's Grasp",
        "Gore Rider, Thundergod's Vigor"
      ],
      endgame: [
        "Grief Phase Blade",
        "Exile (Vex Ohm Ist Dol) in an elite paladin shield",
        "Guillaume's Face",
        "Dracul's Grasp (Life Tap)",
        "Highlord's Wrath, Raven Frost",
        "Thundergod's Vigor, Gore Rider",
        "Call to Arms swap"
      ]
    },
    stats: {
      plan: "Enough Strength for a shield, enough Dexterity for max block, rest Vitality.",
      note: "Resistances are not optional. Overstack them for Uber Mephisto's Conviction."
    },
    breakpoints: [
      { label: "Smite speed", value: "Follows the weapon's base speed — Grief Phase Blade is the safe answer" },
      { label: "Block", value: "75% with Holy Shield" },
      { label: "Resistances", value: "300%+ effective for Uber Mephisto" }
    ],
    playstyle: [
      "Pre-buff Battle Orders, Holy Shield and Fanaticism.",
      "Smite the boss and keep smiting — it cannot miss and it cannot be interrupted.",
      "Refresh Life Tap if it falls off; that is what keeps you alive.",
      "For Ubers, clear the adds first and pull bosses one at a time."
    ],
    pros: ["The best Uber killer in the game", "Needs very little to function", "Always hits"],
    cons: ["Slow at farming", "Short range", "Useless without Crushing Blow"],
    tips: ["Black in a club is the cheapest 40% Crushing Blow in the game.", "A Life Tap wand on swap is a cheap alternative to Dracul's."]
  }
];

/* ============================================================
   GUIDES
   ============================================================ */

const GUIDES = [
  {
    id: "difficulty-gates",
    title: "Normal, Nightmare, Hell: when to move",
    category: "Progression",
    readTime: 7,
    summary: "The level bands for every difficulty and act, where all 110 skill points come from, and where to farm when you arrive under-levelled.",
    body: `
      <p>Difficulty in D2R is not a slider — it is the same campaign three times with a level jump between each run. Monsters gain roughly forty levels per difficulty, your resistances are taxed, and experience stops paying for anything far below your level. The game never tells you when to move, so here is the schedule.</p>

      <h2>The bands</h2>
      <div class="table-wrap"><table class="data">
        <thead><tr><th>Difficulty</th><th>Act</th><th>Target level</th><th>What the act is for</th></tr></thead>
        <tbody>
          <tr><td class="strong">Normal</td><td>I</td><td>1–12</td><td>Den of Evil for the skill point; the Countess for Tal, Eth, Ral and Ort.</td></tr>
          <tr><td class="strong">Normal</td><td>II</td><td>12–18</td><td>Radament's skill point, the Horadric Cube, Duriel.</td></tr>
          <tr><td class="strong">Normal</td><td>III</td><td>18–24</td><td>Lam Esen's Tome for five stat points; the High Council.</td></tr>
          <tr><td class="strong">Normal</td><td>IV</td><td>24–28</td><td>Izual for two skill points; Diablo.</td></tr>
          <tr><td class="strong">Normal</td><td>V</td><td>28–38</td><td>Larzuk's socket quest, Anya's resistance scroll, Baal.</td></tr>
          <tr><td class="strong">Nightmare</td><td>I–II</td><td>40–50</td><td>Every quest reward again; the resistance penalty starts at −40%.</td></tr>
          <tr><td class="strong">Nightmare</td><td>III–IV</td><td>50–60</td><td>Level 50+ monsters and the first real gear checks.</td></tr>
          <tr><td class="strong">Nightmare</td><td>V</td><td>60–68</td><td>Baal again, and the last cheap levels before the tax.</td></tr>
          <tr><td class="strong">Hell</td><td>I–II</td><td>70–80</td><td>−100% resistance, immunities everywhere, and farming starts to beat questing.</td></tr>
          <tr><td class="strong">Hell</td><td>III–V</td><td>80–92</td><td>Level 85 areas, Terror Zones, the torch.</td></tr>
          <tr><td class="strong">Hell</td><td>—</td><td>93–99</td><td>Terror Zone rotations and Baal; the last six levels cost more than the first ninety.</td></tr>
        </tbody>
      </table></div>

      <h2>Normal → Nightmare: leave at 38–42</h2>
      <p>Baal down and every Normal quest claimed is the threshold; the level is the evidence that you did it. Nightmare Act I monsters are level 36 and up, so arriving at 38 means the fights still pay experience, while arriving at 30 means four levels of monster standing on one difficulty's worth of gear.</p>
      <ul>
        <li>Take Anya's scroll before you leave — ten to all resistances is worth more in Nightmare than it was in Normal.</li>
        <li>Spend Larzuk's socket on the item you will still be wearing at 60, not on whatever weapon Act II handed you.</li>
        <li>Buy a resistance shield before the jump. Ancient's Pledge (Ral Ort Tal) is still the cheapest answer in the game.</li>
      </ul>

      <h2>Nightmare → Hell: leave at 65–72</h2>
      <p>Hell carries a −100% resistance penalty, which means a character sitting at 75% in Nightmare walks in at −25%. That penalty is the difficulty. Do not enter Hell with negative fire, cold and lightning and expect potions to solve it.</p>
      <ul>
        <li>Casters can go at 65 if their damage skill is maxed. Melee, and anything that has to stand still, wants 70–72.</li>
        <li>Sunder charms only drop from Terror Zone monsters and only once you are level 75 — Hell is where they begin.</li>
        <li>If a Hell act feels like a wall, the fix is usually one resistance item, not five more levels.</li>
      </ul>

      <h2>Where the points come from</h2>
      <p>Two sources, and most players only count the first. You get one skill point per level from 2 to 99 — level 1 pays nothing — and four more from quests in each difficulty. Den of Evil pays one, Radament's Lair pays one, and Izual pays two.</p>
      <div class="table-wrap"><table class="data">
        <thead><tr><th>Reward</th><th>Points</th><th>Times available</th><th>Total</th></tr></thead>
        <tbody>
          <tr><td class="strong">Levels 2–99</td><td>1 skill per level</td><td>98 levels</td><td>98</td></tr>
          <tr><td class="strong">Den of Evil</td><td>1 skill</td><td>3 — one per difficulty</td><td>3</td></tr>
          <tr><td class="strong">Radament's Lair</td><td>1 skill</td><td>3</td><td>3</td></tr>
          <tr><td class="strong">Izual</td><td>2 skill</td><td>3</td><td>6</td></tr>
          <tr><td class="strong">Skill points</td><td></td><td></td><td class="strong">110</td></tr>
          <tr><td class="strong">Levels 2–99</td><td>5 stats per level</td><td>98 levels</td><td>490</td></tr>
          <tr><td class="strong">Lam Esen's Tome</td><td>5 stats</td><td>3</td><td>15</td></tr>
          <tr><td class="strong">Stat points</td><td></td><td></td><td class="strong">505</td></tr>
        </tbody>
      </table></div>
      <p>That is the whole budget behind the <a href="skill-tree.html">skill tree builder</a> and the <a href="build-planner.html">build planner</a>. The quest four are also the easiest points in the game to walk past: finish a difficulty without Den of Evil and you have thrown away a skill point that never comes back at any level.</p>

      <h3>What you should have when you move on</h3>
      <ul>
        <li><strong>Leaving Normal at 40</strong> — 39 from levels, 4 from quests: about 43 skill points.</li>
        <li><strong>Leaving Nightmare at 68</strong> — 67 from levels, 8 from quests: about 75.</li>
        <li><strong>Level 99</strong> — 98 from levels, 12 from quests: all 110.</li>
      </ul>
      <p>If a build guide tells you to have a maxed skill and its synergy by 70, that is roughly what it is asking for: 75 points, minus the prerequisites on the way up.</p>

      <h2>What else resets each difficulty</h2>
      <ul>
        <li>Lam Esen's Tome pays five stat points again in every difficulty — fifteen across a run.</li>
        <li>Larzuk's socket quest and Anya's resistance scroll come back in each difficulty.</li>
        <li>Akara gives one free respec per difficulty, three in a run. Tokens of Absolution cover the rest.</li>
      </ul>

      <h2>If you are under-levelled</h2>
      <p>Do not grind random monsters. The game pays for quests, and for areas near your level:</p>
      <ul>
        <li><strong>Normal</strong> — Tristram runs from 6 to 15, Tomb runs through Act II, then Baal to 40.</li>
        <li><strong>Nightmare</strong> — Baal runs, or the Countess if you need runes more than levels.</li>
        <li><strong>Hell</strong> — Terror Zones are the whole answer after 75: the zone scales to your level plus two, so it always pays.</li>
        <li>In single player, <code>/players 8</code> multiplies experience without changing the drops you are already chasing.</li>
      </ul>

      <h2>If you are over-levelled</h2>
      <p>Experience from monsters more than about five levels below you collapses, which is why farming the same low area at 80 feels pointless — it is. When an area stops paying, the next act pays more than the current one ever will.</p>

      <h2>Class adjustments</h2>
      <ul>
        <li><strong>Summoner, trapper, hammerdin</strong> — the bands above are honest; these clear Hell on schedule.</li>
        <li><strong>Melee, bowazon, frenzy</strong> — add five to ten levels to every gate. Attack rating and life are the reason.</li>
        <li><strong>Poison and bone</strong> — faster in Normal, slower the moment immunities appear; a sunder charm or a second damage type carries Hell.</li>
      </ul>

      <p>If you want the build that makes each gate easy, start from <a href="builds.html">the roster</a>. If you want the numbers behind the penalties, the <a href="metrics.html#breakpoints">metrics page</a> has them.</p>
    `
  },
  {
    id: "levelling",
    title: "From Rogue Encampment to Hell",
    category: "Progression",
    readTime: 8,
    summary: "A levelling roadmap that skips the wandering: what to do at each level band, which quests are worth the detour, and when to start farming.",
    body: `
      <p>Levelling in D2R is mostly about not wasting time. The game gives you enormous experience for finishing quests and almost nothing for killing random monsters in the wrong area. Follow the quest line, take the rewards that matter, and only start farming when farming is actually better than progressing.</p>
      <h2>Levels 1–20: Act I, no farming</h2>
      <p>Clear the Den of Evil immediately — it is worth a skill point. Push through the Cold Plains and Stony Field, and take every waypoint you pass. This is also when you start collecting the runes for the cheap runewords: the Countess in the Forgotten Tower drops Tal, Eth, Ral, Ort and Thul regularly.</p>
      <ul>
        <li><strong>Stealth</strong> (Tal Eth) — 25% FCR and run speed for two runes.</li>
        <li><strong>Lore</strong> (Ort Sol) — +1 skills in a two-socket helm.</li>
        <li><strong>Ancient's Pledge</strong> (Ral Ort Tal) — +43–48% all resistance in a three-socket shield.</li>
      </ul>
      <h2>Levels 20–40: Acts II–V</h2>
      <p>Andariel and Duriel give big chunks of experience. Do not skip the quests that pay stat or skill points:</p>
      <ul>
        <li><strong>Den of Evil</strong> — +1 skill point.</li>
        <li><strong>Radament's Lair</strong> — +1 skill point and a free book of skill.</li>
        <li><strong>Izual</strong> — +2 skill points.</li>
        <li><strong>Lam Esen's Tome</strong> — +5 stat points.</li>
        <li><strong>The Golden Bird</strong> — +20 life.</li>
        <li><strong>Frozen Anya</strong> — +10% all resistance.</li>
      </ul>
      <p>Baal in Normal is the first real experience farm. Public Baal runs will carry you from the low 30s to 40+ in a handful of games.</p>
      <h2>Levels 40–70: Nightmare</h2>
      <p>Quest through Nightmare normally. Nightmare Countess is the best mid-rune source in the game, Nightmare Andariel and Mephisto drop the gear that carries you into Hell, and Nightmare Baal runs are the standard 60–75 grind. This is the band where you finish your starter runewords and your resistances.</p>
      <h2>Levels 70+: Hell and the real game</h2>
      <p>Enter Hell at 70 if your resistances are positive and you have a plan for immunities. The first priority is reaching 75 so you can equip a sunder charm, then finding the Terror Zones and level 85 areas your build can actually clear. See the metrics page for the area list and the farming guide for target selection.</p>
      <h3>Respecs</h3>
      <p>You get one free respec per difficulty from the Den of Evil quest, and unlimited respecs afterwards by cubing a Token of Absolution. Do not spend the free ones casually — but do not hoard them either. A build that is not working in Hell is worse than a respec.</p>
      <h3>Larzuk's socket quest</h3>
      <p>One per difficulty. It adds the maximum number of sockets to a white or superior base, which is how most people make their first Spirit, Insight or Call to Arms. Save it for a base you are sure about.</p>
    `
  },
  {
    id: "sunders",
    title: "Immunities and Sunder Charms",
    category: "Mechanics",
    readTime: 6,
    summary: "How immunity actually works, why a sunder sets resistance to 95%, and how to survive the resistance penalty it hands you.",
    body: `
      <p>Hell difficulty is built around immunities. Every monster with a resistance above 100% is immune to that damage type, and most of the popular farming areas are full of them. Sunder charms are the patch 2.5 answer to that problem.</p>
      <h2>What a sunder actually does</h2>
      <p>A sunder charm does not remove resistance — it caps it. If a monster is immune to the charm's damage type, its resistance is set to <strong>95%</strong> instead of 100% or more. You are still doing almost nothing to it, but you are doing something, and that something can be amplified by -% enemy resistance from Cold Mastery, Conviction, Lower Resist and gear.</p>
      <p>Order matters. The sunder applies first, then your -% resistance effects apply in full because the monster is no longer immune. That is why a sunder plus Cold Mastery is transformative and a sunder alone is not.</p>
      <h2>The six charms</h2>
      <table>
        <thead><tr><th>Charm</th><th>Breaks</th><th>Penalty to you</th></tr></thead>
        <tbody>
          <tr><td>Black Cleft</td><td>Magic immunity</td><td>Magic resistance -45% to -65%</td></tr>
          <tr><td>Bone Break</td><td>Physical immunity</td><td>Physical damage taken +10% to +20%</td></tr>
          <tr><td>Cold Rupture</td><td>Cold immunity</td><td>Cold resistance -70% to -90%</td></tr>
          <tr><td>Crack of the Heavens</td><td>Lightning immunity</td><td>Lightning resistance -70% to -90%</td></tr>
          <tr><td>Flame Rift</td><td>Fire immunity</td><td>Fire resistance -70% to -90%</td></tr>
          <tr><td>Rotting Fissure</td><td>Poison immunity</td><td>Poison resistance -70% to -90%</td></tr>
        </tbody>
      </table>
      <h2>How to get one</h2>
      <ul>
        <li>They only drop in <strong>Terror Zones on Hell difficulty</strong>, and only from Champion, Unique, Super Unique or Boss monsters.</li>
        <li>They require <strong>character level 75</strong> to equip.</li>
        <li>They take up three inventory slots, like any grand charm.</li>
      </ul>
      <h2>Living with the penalty</h2>
      <p>A perfect Cold Rupture costs you 70% cold resistance. In Hell, where you are already at -100% before gear, that is a serious problem. Budget for resistance charms and rings <em>before</em> you equip the sunder, and remember that stacking two of the same sunder only deepens the penalty without improving the break.</p>
      <p>Some builds do not need one at all: a Hammerdin's magic damage is rarely resisted, a Wind Druid's Tornado is physical, and a summoner mostly lets minions and Corpse Explosion do the work. Buy sundaes for the builds that need them and skip the rest.</p>
    `
  },
  {
    id: "ladder-runewords",
    title: "The Ladder-Start Runeword Shortlist",
    category: "Gear",
    readTime: 7,
    summary: "The runewords worth making in the first week, in the order you should make them, and where the runes come from.",
    body: `
      <p>A ladder reset is a race to a small number of runewords. Everything else is noise until you have these. The order below is roughly the order you should chase them, assuming a single character and no trading.</p>
      <h2>Tier 0: the first hour</h2>
      <ul>
        <li><strong>Stealth</strong> — Tal Eth, two-socket body armour. 25% faster cast and 25% run speed for two runes you will find in Act I.</li>
        <li><strong>Lore</strong> — Ort Sol, two-socket helm. +1 to all skills is enormous at level 27.</li>
        <li><strong>Ancient's Pledge</strong> — Ral Ort Tal, three-socket shield. +43–48% all resistance carries you through Nightmare.</li>
      </ul>
      <h2>Tier 1: the ones that define a build</h2>
      <ul>
        <li><strong>Spirit</strong> — Tal Thul Ort Amn, four-socket sword or shield. +2 skills and 25–35% FCR. The best value item in the game, full stop.</li>
        <li><strong>Insight</strong> — Ral Tir Tal Sol, four-socket polearm. Meditation on your mercenary means you stop thinking about mana.</li>
        <li><strong>Rhyme</strong> — Shael Eth, two-socket shield. Cannot be frozen, 25% all resistance, 25% magic find.</li>
        <li><strong>Smoke</strong> — Nef Lum, two-socket body armour. +50% all resistance is the cheapest fix for Hell.</li>
      </ul>
      <h2>Tier 2: the mid-game workhorses</h2>
      <ul>
        <li><strong>Treachery</strong> — Shael Thul Lem, three-socket body armour. 45% IAS and Fade, which is both resistance and damage reduction.</li>
        <li><strong>Duress</strong> — Shael Um Thul. Crushing Blow, cold damage and resistances in one package.</li>
        <li><strong>Oath</strong> — Shael Pul Mal Lum, in an ethereal elite base. Indestructible and genuinely strong for the rune cost.</li>
        <li><strong>Obedience</strong> — Hel Ko Thul Eth Fal on a mercenary. Crushing Blow and huge damage for cheap runes.</li>
      </ul>
      <h2>Tier 3: the ladder-defining items</h2>
      <ul>
        <li><strong>Call to Arms</strong> — Amn Ral Mal Ist Ohm. Battle Orders on swap is the single biggest survivability upgrade in the game.</li>
        <li><strong>Heart of the Oak</strong> — Ko Vex Pul Thul. +3 skills and 40% FCR for casters.</li>
        <li><strong>Grief</strong> — Eth Tir Lo Mal Ral. The physical damage benchmark; it makes every melee build viable.</li>
        <li><strong>Enigma</strong> — Jah Ith Ber. Teleport for everyone else, plus enormous Strength.</li>
        <li><strong>Infinity</strong> — Ber Mal Ber Ist on a mercenary. Conviction is what makes lightning builds work.</li>
      </ul>
      <h2>Where the runes come from</h2>
      <p>Normal and Nightmare Countess for everything up to around Lem. Hell Countess for mid runes. The Hellforge quest on every difficulty for a guaranteed mid-to-high rune. Lower Kurast superchests at higher player counts for high runes. Travincal, Chaos Sanctuary, cows and the level 85 areas for everything else, with Terror Zones scaling the whole thing up.</p>
      <p>Do not cube your runes upward casually. The recipes are lossy and the low runes are more useful as currency and for levelling gear than they are as ingredients.</p>
    `
  },
  {
    id: "mercenaries",
    title: "The Mercenary Handbook",
    category: "Gear",
    readTime: 6,
    summary: "Which mercenary to hire, which aura you actually want, and the three-item gear package that keeps them alive in Hell.",
    body: `
      <p>Your mercenary is a second character. In most builds they are the difference between a smooth farm and a constant retreat, and in a few builds — lightning casters, summoners, bowazons — they are the build.</p>
      <h2>Who to hire</h2>
      <ul>
        <li><strong>Act II Desert Mercenary</strong> — the default. Nightmare difficulty hires give you the auras that matter: Holy Freeze (defensive), Might (physical damage), Thorns and Blessed Aim. Normal and Hell hires give different aura sets, so hire in the difficulty whose aura you want.</li>
        <li><strong>Act I Rogue</strong> — fire or cold arrows, plus Inner Sight. Cheap, ranged, and genuinely useful for casters who want a body that does not stand in melee.</li>
        <li><strong>Act III Iron Wolf</strong> — elemental caster. Rarely the best choice, but fun on a cold build.</li>
        <li><strong>Act V Barbarian</strong> — dual-wielding melee with Battle Cry. Since patch 2.4 they are a real option for physical builds that want a front line.</li>
      </ul>
      <h2>The three-item package</h2>
      <h3>Weapon</h3>
      <ul>
        <li><strong>Insight</strong> — Meditation. The levelling default for anything with mana problems.</li>
        <li><strong>Obedience</strong> — Crushing Blow and big damage for cheap runes.</li>
        <li><strong>Infinity</strong> — Conviction. Mandatory for lightning builds and excellent for fire.</li>
        <li><strong>Lawbringer</strong> — Sanctuary aura and Decrepify procs. Excellent against physical immunes.</li>
        <li><strong>The Reaper's Toll</strong> — Decrepify on striking, and it does not need a runeword.</li>
      </ul>
      <h3>Helm</h3>
      <ul>
        <li><strong>Andariel's Visage</strong> — the standard. Life leech, attack speed and Strength, with a fire resistance penalty you fix with a Ral.</li>
        <li><strong>Vampire Gaze</strong> — leech and damage reduction.</li>
        <li><strong>Crown of Ages</strong> — sockets and resistances.</li>
        <li><strong>Tal Rasha's Horadric Crest</strong> — cheap leech and resistances.</li>
      </ul>
      <h3>Body</h3>
      <ul>
        <li><strong>Treachery</strong> — 45% IAS and Fade. The best cheap mercenary armour by a mile.</li>
        <li><strong>Fortitude</strong> — 300% enhanced damage on a mercenary weapon, huge damage on the body.</li>
        <li><strong>Duress</strong> — Crushing Blow and resistances.</li>
        <li><strong>Shaftstop</strong> — damage reduction, still fine.</li>
      </ul>
      <h2>Keeping them alive</h2>
      <p>Feed them potions manually — they will not drink on their own. Rehire if they fall behind in level, since a mercenary's level is set at hire and does not catch up. And remember that a mercenary only benefits from auras and curses in the usual way: your sunder charm does not help their damage, because the effect only applies to the character holding it.</p>
    `
  },
  {
    id: "magic-find",
    title: "Magic Find, Player Counts and Terror Zones",
    category: "Farming",
    readTime: 10,
    summary: "How magic find actually scales, why clear speed beats another 200%, and the builds that wear it without slowing down.",
    body: `
      <p>Magic find is the most misunderstood stat in the game. It does not add item drops — it shifts the quality roll of items that were going to drop anyway, and it does so with heavy diminishing returns.</p>
      <h2>The diminishing returns</h2>
      <p>The effective bonus for a given quality is <code>MF × K / (MF + K)</code>, where K is 250 for uniques, 500 for sets and 600 for rares. What that means in practice:</p>
      <div class="table-wrap">
      <table class="data">
        <thead><tr><th>Magic find</th><th>Unique bonus</th><th>Set bonus</th><th>Rare bonus</th><th>Magic bonus</th></tr></thead>
        <tbody>
          <tr><td>0%</td><td>0%</td><td>0%</td><td>0%</td><td>0%</td></tr>
          <tr><td>50%</td><td>~42%</td><td>~45%</td><td>~46%</td><td>50%</td></tr>
          <tr><td>100%</td><td>~71%</td><td>~83%</td><td>~86%</td><td>100%</td></tr>
          <tr><td>150%</td><td>~94%</td><td>~115%</td><td>~120%</td><td>150%</td></tr>
          <tr><td>200%</td><td>~111%</td><td>~143%</td><td>~150%</td><td>200%</td></tr>
          <tr><td class="strong">250%</td><td class="strong">~125%</td><td>~167%</td><td>~176%</td><td>250%</td></tr>
          <tr><td>300%</td><td>~136%</td><td>~188%</td><td>~200%</td><td>300%</td></tr>
          <tr><td>400%</td><td>~154%</td><td>~222%</td><td>~240%</td><td>400%</td></tr>
          <tr><td class="strong">500%</td><td class="strong">~167%</td><td>~250%</td><td>~273%</td><td>500%</td></tr>
          <tr><td>750%</td><td>~188%</td><td>~300%</td><td>~333%</td><td>750%</td></tr>
          <tr><td>1000%</td><td>~200%</td><td>~333%</td><td>~375%</td><td>1000%</td></tr>
        </tbody>
      </table>
      </div>
      <p>Read it as a ladder, not a sum. The first 100% lifts your unique roll by 71 points. Doubling to 200% adds another 40. Doubling again to 400% adds 43. Then 400% to 800% adds about 37, and the last 200 points to 1000% add 9. That is the whole stat: it pays enormously once, and then it stops.</p>
      <p>Two shorthand numbers worth carrying around. At <strong>250%</strong> you have exactly half of the maximum possible unique bonus. At <strong>500%</strong> you have two thirds. The final third is unbounded — it costs the rest of your gear and never arrives.</p>

      <h2>What magic find does not do</h2>
      <ul>
        <li><strong>It does not add drops.</strong> Item quantity comes from player count, monster type and area. Magic find only re-rolls the quality of what was already falling.</li>
        <li><strong>It does not touch runes.</strong> Runes have no quality tier, so every rune you are hunting is completely indifferent to your magic find.</li>
        <li><strong>It does not change the base item.</strong> The game picks the base first, then rolls quality — and more magic find means <em>fewer</em> white and socketed bases, which matters if you are farming elite bases for runewords.</li>
        <li><strong>It comes from whoever lands the killing blow.</strong> A mercenary in your old magic find gear contributes its own total on its own kills, not yours.</li>
        <li><strong>It is not a target.</strong> There is no drop you can only get at 400%. A 250% character who runs twice as often sees more of everything.</li>
      </ul>

      <h2>Efficiency: items per hour, not magic find</h2>
      <p>Your real throughput is <code>(1 + unique bonus) × items dropped ÷ time</code>. Magic find lives in the first term, which is why it loses to clear speed so quickly. Take a run you can do in under a minute and see what a bigger number actually buys:</p>
      <div class="table-wrap">
      <table class="data">
        <thead><tr><th>Magic find</th><th>Unique multiplier</th><th>Seconds per run</th><th>Relative uniques per hour</th></tr></thead>
        <tbody>
          <tr><td>0%</td><td>×1.00</td><td>45</td><td>100</td></tr>
          <tr><td>250%</td><td>×2.25</td><td>60</td><td class="strong">169</td></tr>
          <tr><td>500%</td><td>×2.67</td><td>60</td><td class="strong">200</td></tr>
          <tr><td>500%</td><td>×2.67</td><td>80</td><td>150</td></tr>
          <tr><td>750%</td><td>×2.88</td><td>75</td><td>173</td></tr>
          <tr><td>1000%</td><td>×3.00</td><td>120</td><td>113</td></tr>
        </tbody>
      </table>
      </div>
      <p>Rows three and four are the same character in the same gear, twenty seconds apart. The slower version is worse than the 250% set it replaced. Row six is the punchline: a 1000% setup that doubles your run time is worse than having no magic find at all.</p>
      <p>So build for damage first, then add magic find until the runs stop feeling fast. For most characters that lands at <strong>200–300%</strong> in Hell. A character built specifically to farm can hold 350–450% without giving up a second. Past that you are playing a different game — the one where you admire the number.</p>
      <p>Three other levers are worth more than another 100% magic find:</p>
      <ul>
        <li><strong>Player count.</strong> Going from 1 to 3 cuts the no-drop chance hard, and 5 to 7 does it again. Life goes up with it; experience goes up more.</li>
        <li><strong>Target quality.</strong> Act bosses, super uniques and level 85 area packs already roll better bases. Magic find multiplies a good roll; it cannot rescue white trash in a level 70 cave.</li>
        <li><strong>The run you will actually repeat.</strong> A 40-second farm you can do a hundred times beats a 90-second one you dread. Fatigue is a throughput stat.</li>
      </ul>
      <h2>Player count</h2>
      <p>More players in the game reduces the chance that a monster drops nothing, which means more items — up to about 8 players. It does not change the quality of those items, it also raises monster life, and it dramatically increases experience. In single player you can set it directly with <code>/players 8</code>; online it is the number of players in the game, party or not.</p>
      <p>The practical rule: farm at the highest player count you can still clear quickly. A run that takes twice as long for 40% more drops is a worse run.</p>
      <h2>Terror Zones</h2>
      <p>After you beat Baal on a difficulty, Terror Zones rotate hourly. A terrorised area's monster level is raised to roughly your character level plus two, capped at 96, which means:</p>
      <ul>
        <li>Monsters give experience appropriate to your level, all the way to 99.</li>
        <li>Item level scales, so Terror Zone grand charms can roll the best affixes.</li>
        <li>Sunder charms drop, but only from Champion, Unique, Super Unique and Boss monsters, and only on Hell.</li>
      </ul>
      <p>For most players the Terror Zone is simply "the best place to be right now", provided your build can handle its immunities. If it cannot, a fixed level 85 area is a better use of the hour.</p>
      <h2>Best builds for magic find</h2>
      <p>Comfortable magic find means the number you can wear in Hell without the run getting slower. A build that can hold 400% but clears in twice the time is not a farming build — it is a trophy.</p>
      <div class="table-wrap">
      <table class="data wide">
        <thead><tr><th>Build</th><th>Comfortable MF</th><th>Why it works</th><th>Where it farms</th></tr></thead>
        <tbody>
          <tr><td class="strong"><a href="build.html?b=blizzard">Blizzard Sorceress</a></td><td class="strong">300–400%</td><td>Teleport plus damage that needs no gear. Three Tal Rasha pieces are magic find and a set bonus at once.</td><td>Ancient Tunnels, Mephisto, Cows</td></tr>
          <tr><td class="strong"><a href="build.html?b=hammerdin">Hammerdin</a></td><td class="strong">250–350%</td><td>Magic damage that ignores most immunities, and Enigma for the teleport every farmer needs.</td><td>Chaos Sanctuary, Pits, Cows</td></tr>
          <tr><td class="strong"><a href="build.html?b=summoner">Summoner Necromancer</a></td><td>250–300%</td><td>Your army does the damage, so your gear slots are free for magic find. Low attention cost per run.</td><td>Chaos Sanctuary, Pits, Cows</td></tr>
          <tr><td class="strong"><a href="build.html?b=whirlwind">Whirlwind Barbarian</a></td><td>250–350%</td><td>Find Item rolls the corpse a second time — a quantity multiplier no other class has.</td><td>Travincal, Pits, Chaos</td></tr>
          <tr><td class="strong"><a href="build.html?b=trapper">Lightning Trapper</a></td><td>200–300%</td><td>No aiming, no melee risk, and Death Sentry turns a pack into a chain reaction.</td><td>Pits, Chaos, Cows</td></tr>
          <tr><td class="strong"><a href="build.html?b=nova">Nova Sorceress</a></td><td>150–250%</td><td>Fastest clear in the game once Infinity is up — and the gear budget went to Infinity, not magic find.</td><td>Chaos, Cows, Arcane</td></tr>
          <tr><td class="strong"><a href="build.html?b=javazon">Lightning Javazon</a></td><td>100–200%</td><td>The best density clear there is, with every slot spent on damage. She farms in volume, not in quality.</td><td>Cows, Chaos, Worldstone Keep</td></tr>
        </tbody>
      </table>
      </div>
      <p>The <a href="build.html?b=smiter">Smiter</a> is not on the list on purpose: it exists to kill Ubers, and its magic find is whatever happens to be on the gear. Farm with one character, torch with another.</p>

      <h2>The short version</h2>
      <ul>
        <li>100% is worth having, 250% is the sweet spot, 500% is a specialist's number.</li>
        <li>Magic find is free only when it does not cost you a second per kill.</li>
        <li>Runes ignore it. Player count and monster type do not.</li>
        <li>The best farmer is the build you can play for an hour, not the one with the biggest number on the character sheet.</li>
      </ul>
    `
  },
  {
    id: "rune-farming",
    title: "Rune Farming: How and Where",
    category: "Farming",
    readTime: 9,
    summary: "Every rune source in Resurrected, what it actually drops, the player count and run length that make it work, and which runewords each one pays for.",
    body: `
      <p>Rune drops ignore magic find completely — the stat only shifts the quality of items that were going to drop anyway, and a rune is not a quality roll. What decides your runes is monster level and how many level-appropriate monsters you kill per hour. That leaves two plans: <strong>target</strong> a source with a special rune table, or farm a dense high-level area for <strong>volume</strong>. The good ladder start uses both.</p>
      <h2>The sources, and what they really drop</h2>
      <table>
        <thead><tr><th>Source</th><th>Where</th><th>Rune range</th><th>Why farm it</th></tr></thead>
        <tbody>
          <tr><td>The Countess</td><td>Forgotten Tower 5, Black Marsh (Act I)</td><td>Normal El–Ral; Nightmare to Io (regular drops to Ko); Hell to Ist (regular drops to Lo)</td><td>The only reliable low and mid rune faucet. Also drops Keys of Terror.</td></tr>
          <tr><td>The Hellforge</td><td>River of Flame (Act IV quest)</td><td>Normal El–Amn; Nightmare Sol–Um; Hell Hel–Gul</td><td>One guaranteed rune per character per difficulty, with equal odds across the range.</td></tr>
          <tr><td>Lower Kurast superchests</td><td>Lower Kurast (Act III, Hell)</td><td>High runes, up to Ber</td><td>No combat, short runs, and the best high-rune odds per hour in single player.</td></tr>
          <tr><td>The Cow Level</td><td>Rogue Encampment portal (Hell)</td><td>Every rune in the game, Zod included</td><td>Raw density. Nothing beats killing a screen at a time.</td></tr>
          <tr><td>Travincal council</td><td>Travincal (Act III, Hell)</td><td>Very high runes, at very low odds</td><td>Short runs, plus gold and charms. The classic gold barb route.</td></tr>
          <tr><td>Chaos Sanctuary</td><td>River of Flame (Act IV, Hell)</td><td>Every rune the area level allows</td><td>Seal bosses, dense packs, and Diablo at the end.</td></tr>
          <tr><td>Terror Zones</td><td>Hourly rotation (Hell, after Baal)</td><td>Every rune, plus sunder charms</td><td>The highest monster levels in the game. Volume with a bonus.</td></tr>
        </tbody>
      </table>
      <h2>The Countess: how to run her</h2>
      <p>She is the exception that makes early runewords possible, because her bonus rune drop sits on top of her normal loot and always gives at least one rune. The catch is that the bonus table is capped by difficulty, and extra players crowd it out: more players means more regular item drops and fewer rune rolls. Run her at <strong>players 1–2</strong>, not 8.</p>
      <ul>
        <li><strong>Normal</strong> — El to Ral. This is where Stealth, Lore and Ancient's Pledge come from; ten runs usually covers all three.</li>
        <li><strong>Nightmare</strong> — bonus runes to Io, regular drops to Ko. Amn, Sol, Shael and Dol for Spirit, Insight and Rhyme all live here.</li>
        <li><strong>Hell</strong> — bonus runes to Ist, regular drops to Lo. Expect roughly one Ist per few hundred runs. She is cold and fire immune in Hell, so bring physical, lightning or poison, or let the mercenary do it.</li>
      </ul>
      <p>Route: Black Marsh waypoint, follow the wall until the tower appears, five levels down, kill, waypoint out. Sixty seconds once you know the map, and the map only changes when you change difficulty in single player or join a new game online.</p>
      <h2>The Hellforge: how to use it</h2>
      <p>Smash the soulstone in the River of Flame and you get gems plus one rune. On Hell the range is Hel to Gul with equal odds for every rune in it — a one-in-eleven shot at a Gul, per character, per difficulty. It is not repeatable on the same character, so the play is to level or rush characters through Act IV and take the quest each time. Do not complete it in a party where others still need it: only one rune drops for the whole group.</p>
      <h2>Lower Kurast: how to run the superchests</h2>
      <p>Lower Kurast's huts hold superchests whose drop patterns reach Ber. The run is: waypoint, open the two huts by the campfire plus the campfire stash, leave, remake. No monsters need to die. Twenty to thirty seconds a run, and several hundred runs for a realistic high rune.</p>
      <ul>
        <li>Set <strong>/players 7 or 8</strong> first. Superchest rune odds scale with player count — the opposite of the Countess.</li>
        <li>This is a single-player optimisation: online, the player count is whoever is in the game, so the runs are not worth the walk.</li>
        <li>Keep one map. In single player it persists until you change difficulty, and a campfire next to the waypoint is worth re-rolling for.</li>
        <li>Expect high runes to be rare: Ber is roughly one in three thousand runs at players 7 on a two-campfire map.</li>
      </ul>
      <h2>Volume: cows, Travincal, Chaos, Terror Zones</h2>
      <p>Everything above targets a source. Everything here is kills per hour, and it is where most high runes actually come from.</p>
      <ul>
        <li><strong>Cows</strong> — the densest area in the game, and Hell bovines can drop any rune including Zod. Five to eight minutes a clear on a build that kills whole screens. Skip the Cow King if you still need the portal.</li>
        <li><strong>Travincal</strong> — eleven council members in one room. High runes are rare, but the run is short and the gold, charms and jewellery pay between drops.</li>
        <li><strong>Chaos Sanctuary</strong> — seal bosses plus Diablo, all at high area level, in a fixed layout you can memorise. The best all-round farm for a finished character.</li>
        <li><strong>Terror Zones</strong> — monster level up to 96, which unlocks every rune and the sunder charms. Run the Terror Zone your build clears fastest, not the one with the best reputation.</li>
        <li><strong>Ghosts and wraiths</strong> — the Arcane Sanctuary and Worldstone Keep are full of them, and their drop table is weighted toward runes, gems and jewellery rather than weapons and armour. A good route for a lightning or poison build that cannot do cows.</li>
      </ul>
      <h2>Which runes to chase, by tier</h2>
      <p>The builds on this site are written in three gear tiers, and each tier maps onto a different farming plan.</p>
      <ul>
        <li><strong>Minimal</strong> — Tal, Eth, Ort, Ral, Thul, Amn, Sol. Normal and Nightmare Countess cover all of it. Nothing here needs a high rune and nothing here is worth trading for.</li>
        <li><strong>Medium</strong> — Lem, Ko, Fal, Lum, Pul, Um, Mal. Hell Countess, the Hellforge and your first Terror Zones. Expect hours, not days.</li>
        <li><strong>High</strong> — Ist, Ohm, Vex, Lo, Sur, Ber, Jah, Cham, Zod. Lower Kurast, cows, Travincal, Chaos and Terror Zones, plus cubing the surplus. These are volume runs measured in hundreds, not a boss you can camp.</li>
      </ul>
      <h2>Rules that apply everywhere</h2>
      <ul>
        <li><strong>Magic find is dead weight.</strong> Wear your clearing gear, not your MF gear. Speed is the only stat that matters for runes.</li>
        <li><strong>Cubing up is a tax.</strong> Two Ist into a Gul throws away trade value; only cube when you are one rune short of a specific runeword you are about to make.</li>
        <li><strong>Runes are not bases.</strong> A Ber does nothing without a three-socket armour. Farm bases in cows and normal-difficulty areas, and spend Larzuk's quest on the piece you are sure about.</li>
        <li><strong>One route at a time.</strong> Pick the source that matches the rune you need, run it for an evening, and stop when you have it. Rotating between five farms is how people finish a season with nothing.</li>
      </ul>
    `
  },
  {
    id: "ubers",
    title: "Uber Tristram, Start to Finish",
    category: "Endgame",
    readTime: 8,
    summary: "Keys, organs, three bosses and one torch. The full chain, the gear check, and the mistakes that get people killed.",
    body: `
      <p>Uber Tristram is the endgame encounter in D2R and the only source of the Hellfire Torch. It is not hard once you know the chain — it is just unforgiving of bad preparation.</p>
      <h2>Step 1: collect keys</h2>
      <table>
        <thead><tr><th>Key</th><th>Boss</th><th>Location</th></tr></thead>
        <tbody>
          <tr><td>Terror Key</td><td>The Countess</td><td>Forgotten Tower, Level 5 (Black Marsh)</td></tr>
          <tr><td>Hate Key</td><td>The Summoner</td><td>Arcane Sanctuary</td></tr>
          <tr><td>Destruction Key</td><td>Nihlathak</td><td>Halls of Vaught</td></tr>
        </tbody>
      </table>
      <p>You need three full sets — nine keys in total — to make the three organ portals. Keys are tradeable and are a reasonable thing to buy if you hate the runs.</p>
      <h2>Step 2: the three organ bosses</h2>
      <p>Cube one of each key in the Horadric Cube in Act V to open a portal to one of three mini-uber zones:</p>
      <ul>
        <li><strong>Matron's Den</strong> — Lilith. Heavy poison damage; bring poison resistance and antidotes, or kill her fast.</li>
        <li><strong>Forgotten Sands</strong> — Duriel. Physical damage, and he is genuinely fast.</li>
        <li><strong>Furnace of Pain</strong> — Izual. Cold and physical, with a large health pool.</li>
      </ul>
      <p>Each drops one organ: Diablo's Horn, Baal's Eye, Mephisto's Brain. Cube all three in Act V to open the red portal to Uber Tristram.</p>
      <h2>Step 3: Uber Tristram</h2>
      <p>Three bosses, all with enormous health, all immune to being trivialised by raw damage alone. Crushing Blow does the heavy lifting.</p>
      <ul>
        <li><strong>Uber Mephisto</strong> — the dangerous one. He has a Conviction aura that shreds resistances, so overstack them before you go in. Pull him away from the others.</li>
        <li><strong>Uber Diablo</strong> — big physical damage and a lot of health. Life Tap and Crushing Blow.</li>
        <li><strong>Uber Baal</strong> — summons adds and teleports. Clear the adds or they will chew through your mercenary.</li>
      </ul>
      <h2>The gear check</h2>
      <ul>
        <li><strong>Crushing Blow</strong> — 40%+ is the target. Guillaume's Face, Gore Rider and Goblin Toe are the usual sources.</li>
        <li><strong>Life Tap</strong> — Dracul's Grasp or a wand on swap. Without it, you will die to sustained damage.</li>
        <li><strong>Resistances</strong> — overstacked, especially for Mephisto. 300% effective is not excessive.</li>
        <li><strong>Cannot Be Frozen</strong> — Raven Frost or a Cham.</li>
        <li><strong>Pre-buff</strong> — Battle Orders and Holy Shield before you enter the portal.</li>
      </ul>
      <h2>What you get</h2>
      <p>A Hellfire Torch: +3 to a random class's skills, 10–20 to all attributes and resistances, and a chance to cast Diablo's firestorm. It is the best single charm in the game and it is why people run this at all. Tokens of Absolution (from the four essences) let you respec afterwards if the torch rolls for the wrong class — or you trade it.</p>
    `
  },
  {
    id: "crafting",
    title: "Crafting and Reroll Recipes Worth Your Time",
    category: "Gear",
    readTime: 5,
    summary: "The handful of Horadric Cube recipes that actually produce endgame gear, and the ones that just eat your stash.",
    body: `
      <p>Crafting gets a bad reputation because most of it is gambling with extra steps. A few recipes are genuinely worth farming materials for, and they are all about one thing: getting a specific affix onto a specific base.</p>
      <h2>The recipes that matter</h2>
      <h3>Caster amulet</h3>
      <p>Magic amulet + Ral + perfect amethyst + any jewel. The result gets 5–10% faster cast rate from the craft and rolls caster affixes, which is how +2 class skills and 20% FCR end up on the same amulet. The item level of the base matters: gamble amulets on a level 90+ character so the base is high enough to roll the best affixes.</p>
      <h3>Blood gloves</h3>
      <p>Magic heavy gloves + Nef + perfect ruby + any jewel. Crushing Blow plus blood affixes; a pair with 10% Crushing Blow, life leech and IAS is a real endgame item for melee builds.</p>
      <h3>Blood ring</h3>
      <p>Magic ring + Amn + perfect ruby + any jewel. Life leech and life, which is exactly what a melee character is short of.</p>
      <h3>Hit power gloves</h3>
      <p>Magic gloves + Ort + perfect sapphire + any jewel. Chance to cast Frost Nova on being struck, plus knockback. A niche but real defensive option.</p>
      <h2>Rerolls</h2>
      <ul>
        <li><strong>Grand charm reroll</strong> — three perfect gems plus a grand charm re-rolls it. Use Terror Zone grand charms (item level 91+) so the +skill affixes stay possible.</li>
        <li><strong>Rare reroll</strong> — six perfect skulls plus a rare item produces a low-quality rare of the same type. Expensive and usually disappointing, but it is the only way to re-roll a rare you love.</li>
        <li><strong>Magic item reroll</strong> — three perfect gems plus a magic item produces a new magic item of the same type.</li>
        <li><strong>Socket recipe</strong> — three chipped gems plus a magic sword adds sockets, which is a cheap way to make a levelling Spirit base.</li>
      </ul>
      <h2>Materials worth keeping</h2>
      <p>Perfect amethysts, rubies and skulls. Ral, Amn, Nef, Ort and Thul runes — all of which you will otherwise throw away. Magic amulets and rings from gambling. Jewels, always, even bad ones, because every craft needs one.</p>
      <h2>What to skip</h2>
      <p>Safety crafts, most helm and boot crafts, and anything that costs a high rune for a random result. The hit rate is too low to be worth the materials unless you are chasing one specific item for a video.</p>
      <h2>Tokens of Absolution</h2>
      <p>Not a craft, but the most useful cube recipe in the game: Twisted Essence of Suffering (Andariel/Duriel), Charged Essence of Hatred (Mephisto), Burning Essence of Terror (Diablo) and Festering Essence of Destruction (Baal) combine into a Token of Absolution, which grants a full respec. Keep one in your stash at all times.</p>
    `
  },
  {
    id: "solo",
    title: "Solo Self-Found: No Trade, No Shortcuts",
    category: "Solo play",
    readTime: 7,
    summary: "Playing alone changes what is worth chasing and the order you chase it in. The solo ruleset, the early-game checklist, and the farming route that does not need a trade.",
    body: `
      <p>Almost every build guide on the internet assumes you can trade. Solo self-found assumes you cannot: every rune, every base and every charm comes out of a monster you killed or a chest you opened. That changes the route, and the route is the whole game.</p>
      <h2>What solo actually changes</h2>
      <ul>
        <li><strong>Your gear list becomes a route.</strong> "Get a Grief" is not advice. "Farm the Pit until a Phase Blade drops, then cube your way up" is.</li>
        <li><strong>Runes are the bottleneck.</strong> A Ber is not a trade away — it is a ladder of thirty-two upgrades you have to feed, one cube at a time.</li>
        <li><strong>Respecs are precious.</strong> Three free ones from the Den of Evil plus Tokens of Absolution. Do not spend them on a whim, and do not sit in a broken build out of pride either.</li>
        <li><strong>You are the whole party.</strong> Nobody is coming to open a portal, hold a door or tank the Council while you drink.</li>
      </ul>
      <h2>Player count is your difficulty slider</h2>
      <p>In single player, <code>/players 8</code> is free drops and experience at the cost of monster life. Run the highest count you can still clear at speed — eight players that triples your clear time is a worse farm than three players you delete. Extra players also improve rune odds, because fewer drops roll as nothing at all.</p>
      <h2>The first forty levels, solo</h2>
      <p>The early game is two hours that decide the next twenty. In order:</p>
      <ul>
        <li>Clear the Den of Evil first. A skill point at level 2 is worth more than a level.</li>
        <li>Buy nothing. Sell everything. Gold is for potions and one resistance ring.</li>
        <li>Run the Countess until Tal, Eth, Ral and Ort are in the stash. Stealth and Ancient's Pledge are the difference between Nightmare and a wall.</li>
        <li>Do not spread points. One damage skill at 20 beats five skills at 5.</li>
        <li>At 24–30 your main skill arrives. Stop wandering and start farming one area you can already clear.</li>
        <li>Do not chase the endgame item yet. Farm the place your current gear is enough for.</li>
      </ul>
      <h2>The solo farming route</h2>
      <table>
        <thead><tr><th>Target</th><th>What it gives</th><th>Notes</th></tr></thead>
        <tbody>
          <tr><td>The Countess</td><td>Low and mid runes</td><td>Repeatable from Act I; the solo economy starts here</td></tr>
          <tr><td>The Hellforge</td><td>One guaranteed mid or high rune per difficulty</td><td>Do it on every character, forever</td></tr>
          <tr><td>Lower Kurast</td><td>High runes from superchests</td><td>Boring, effective, and better at high player counts</td></tr>
          <tr><td>Cows</td><td>Runeword bases, gems, runes</td><td>The best source of socketed bases</td></tr>
          <tr><td>Level 85 areas</td><td>Everything</td><td>See the metrics page for the full list</td></tr>
          <tr><td>Travincal</td><td>Runes, jewelry, gold</td><td>Needs a character that kills the Council fast</td></tr>
          <tr><td>Terror Zones</td><td>Experience, sunder charms, high item level</td><td>The endgame solo default</td></tr>
        </tbody>
      </table>
      <h2>Builds that do not need a trade</h2>
      <p>The summoner necromancer and the lightning trapper clear Hell in gear they find on the way. The hammerdin and blizzard sorceress need two Spirit bases and very little else. Builds built around Infinity, Grief or two Mosaics are still playable solo — but plan on a second character to farm for them, because that is the honest solo route.</p>
      <h2>Ladder-only caveats</h2>
      <p>Some runewords are ladder-only to create. Check your mode before you plan a build around one; the safest solo plan uses only the recipes available where you actually play.</p>
      <h2>Write it down</h2>
      <p>The other thing solo changes is that nobody else saw it happen. Keep a line about each session — where you were, what dropped, what nearly killed you. Six months from now that notebook is worth more than the character. The chronicles section will show you what that looks like when someone does it properly.</p>
    `
  }
];

/* ============================================================
   METRICS
   ============================================================ */

const FCR_TABLES = [
  { id: "sorceress", label: "Sorceress", values: [0, 9, 20, 37, 63, 105, 200], frames: [13, 12, 11, 10, 9, 8, 7] },
  { id: "sorc-lightning", label: "Sorceress — Lightning / Chain Lightning", values: [0, 7, 15, 23, 35, 52, 78, 117, 194], frames: [19, 18, 17, 16, 15, 14, 13, 12, 11] },
  { id: "paladin", label: "Paladin", values: [0, 9, 18, 30, 48, 75, 125], frames: [15, 14, 13, 12, 11, 10, 9] },
  { id: "necromancer", label: "Necromancer", values: [0, 9, 18, 30, 48, 75, 125], frames: [15, 14, 13, 12, 11, 10, 9] },
  { id: "necro-vampire", label: "Necromancer — Vampire form", values: [0, 6, 11, 18, 24, 35, 48, 65, 86, 120, 180], frames: [23, 22, 21, 20, 19, 18, 17, 16, 15, 14, 13] },
  { id: "barbarian", label: "Barbarian", values: [0, 9, 20, 37, 63, 105, 200], frames: [13, 12, 11, 10, 9, 8, 7] },
  { id: "assassin", label: "Assassin", values: [0, 8, 16, 27, 42, 65, 102, 174], frames: [16, 15, 14, 13, 12, 11, 10, 9] },
  { id: "amazon", label: "Amazon", values: [0, 7, 14, 22, 32, 48, 68, 99, 152], frames: [19, 18, 17, 16, 15, 14, 13, 12, 11] },
  { id: "druid", label: "Druid", values: [0, 4, 10, 19, 30, 46, 68, 99, 163], frames: [18, 17, 16, 15, 14, 13, 12, 11, 10] },
  { id: "druid-wolf", label: "Druid — Werewolf", values: [0, 6, 14, 26, 40, 60, 95, 157], frames: [16, 15, 14, 13, 12, 11, 10, 9] }
];

const FHR_TABLES = [
  { id: "amazon", label: "Amazon", values: [0, 6, 13, 20, 32, 52, 86, 174], frames: [11, 10, 9, 8, 7, 6, 5, 4] },
  { id: "assassin", label: "Assassin", values: [0, 7, 15, 27, 48, 86, 200], frames: [9, 8, 7, 6, 5, 4, 3] },
  { id: "barbarian", label: "Barbarian", values: [0, 7, 15, 27, 48, 86, 200], frames: [9, 8, 7, 6, 5, 4, 3] },
  { id: "druid", label: "Druid", values: [0, 3, 7, 13, 19, 29, 42, 63, 99, 174], frames: [14, 13, 12, 11, 10, 9, 8, 7, 6, 5] },
  { id: "druid-wolf", label: "Druid — Werewolf", values: [0, 9, 20, 42, 86], frames: [7, 6, 5, 4, 3] },
  { id: "druid-bear", label: "Druid — Werebear", values: [0, 5, 10, 16, 24, 37, 54, 86, 152], frames: [13, 12, 11, 10, 9, 8, 7, 6, 5] },
  { id: "necromancer", label: "Necromancer", values: [0, 5, 10, 16, 26, 39, 56, 86, 152], frames: [13, 12, 11, 10, 9, 8, 7, 6, 5] },
  { id: "paladin", label: "Paladin", values: [0, 7, 15, 27, 48, 86, 200], frames: [9, 8, 7, 6, 5, 4, 3] },
  { id: "sorceress", label: "Sorceress", values: [0, 5, 9, 14, 20, 30, 42, 60, 86, 142], frames: [15, 14, 13, 12, 11, 10, 9, 8, 7, 6] }
];

const RUNEWORDS = [
  { name: "Stealth", runes: "Tal · Eth", base: "2-socket body armour", tier: "levelling", effect: "25% FCR, 25% run/walk speed. The first two runes you will find." },
  { name: "Lore", runes: "Ort · Sol", base: "2-socket helm", tier: "levelling", effect: "+1 all skills, +10 Energy. Level 27 and still useful at 90." },
  { name: "Ancient's Pledge", runes: "Ral · Ort · Tal", base: "3-socket shield", tier: "levelling", effect: "+43–48% all resistance. The act 2 staple." },
  { name: "Spirit", runes: "Tal · Thul · Ort · Amn", base: "4-socket sword or shield", tier: "mid", effect: "+2 skills, 25–35% FCR, 55% FHR. The best value item in the game." },
  { name: "Insight", runes: "Ral · Tir · Tal · Sol", base: "4-socket polearm or staff", tier: "levelling", effect: "Level 12–17 Meditation. Solves mana for the whole party." },
  { name: "Rhyme", runes: "Shael · Eth", base: "2-socket shield", tier: "levelling", effect: "Cannot be frozen, +25% all res, 25% MF." },
  { name: "Smoke", runes: "Nef · Lum", base: "2-socket body armour", tier: "levelling", effect: "+50% all resistance. The cheapest Hell survivability fix." },
  { name: "Treachery", runes: "Shael · Thul · Lem", base: "3-socket body armour", tier: "mid", effect: "45% IAS and Fade — resistance plus damage reduction." },
  { name: "Duress", runes: "Shael · Um · Thul", base: "3-socket body armour", tier: "mid", effect: "Crushing Blow, cold damage and resistances." },
  { name: "Wealth", runes: "Lem · Ko · Tir", base: "3-socket body armour", tier: "mid", effect: "100% magic find, 300% gold find." },
  { name: "Peace", runes: "Shael · Thul · Amn", base: "3-socket body armour", tier: "mid", effect: "+2 Amazon skills and a chance to cast Valkyrie." },
  { name: "Myth", runes: "Hel · Amn · Nef", base: "3-socket body armour", tier: "levelling", effect: "+2 Barbarian skills, replenish life." },
  { name: "Lionheart", runes: "Hel · Lum · Fal", base: "3-socket body armour", tier: "mid", effect: "+25 Str, +10 Dex, +20 Vit, +15 Energy, +50 life." },
  { name: "Bone", runes: "Sol · Um · Um", base: "3-socket body armour", tier: "mid", effect: "+2 Necromancer skills, mana and resistances." },
  { name: "Chains of Honor", runes: "Dol · Um · Ber · Ist", base: "4-socket body armour", tier: "endgame", effect: "+2 skills, +65% all res, damage reduction." },
  { name: "Fortitude", runes: "El · Sol · Dol · Lo", base: "4-socket body armour or weapon", tier: "endgame", effect: "300% enhanced damage on a weapon; 20% ctc Chilling Armor on a body." },
  { name: "Enigma", runes: "Jah · Ith · Ber", base: "3-socket body armour", tier: "endgame", effect: "+1 Teleport, +2 skills, enormous Strength." },
  { name: "Bramble", runes: "Ral · Ohm · Sur · Eth", base: "4-socket body armour", tier: "endgame", effect: "+25–50% poison skill damage and Thorns." },
  { name: "Grief", runes: "Eth · Tir · Lo · Mal · Ral", base: "5-socket sword or axe", tier: "endgame", effect: "+340–400 damage and 20% Deadly Strike. The physical benchmark." },
  { name: "Breath of the Dying", runes: "Vex · Hel · El · Eld · Zod · Eth", base: "6-socket weapon", tier: "endgame", effect: "Huge damage, life leech, +30 to all attributes." },
  { name: "Oath", runes: "Shael · Pul · Mal · Lum", base: "4-socket sword, axe or mace", tier: "mid", effect: "Indestructible, 50% IAS, very high damage for the rune cost." },
  { name: "Death", runes: "Hel · El · Vex · Ort · Gul", base: "5-socket sword or axe", tier: "endgame", effect: "50% Crushing Blow and 50% Deadly Strike." },
  { name: "Kingslayer", runes: "Mal · Um · Gul · Fal", base: "4-socket sword or axe", tier: "endgame", effect: "33% Crushing Blow, 50% Open Wounds, +1 Vengeance." },
  { name: "Call to Arms", runes: "Amn · Ral · Mal · Ist · Ohm", base: "5-socket weapon", tier: "endgame", effect: "Battle Orders and Battle Command on swap." },
  { name: "Heart of the Oak", runes: "Ko · Vex · Pul · Thul", base: "4-socket staff or mace", tier: "endgame", effect: "+3 skills, 40% FCR, resistances." },
  { name: "Crescent Moon", runes: "Shael · Um · Tir", base: "3-socket axe, sword or polearm", tier: "mid", effect: "-35% enemy lightning resistance and Static Field procs." },
  { name: "Lawbringer", runes: "Amn · Lem · Ko", base: "3-socket sword, hammer or scepter", tier: "mid", effect: "Sanctuary aura and Decrepify on striking." },
  { name: "Beast", runes: "Ber · Tir · Um · Mal · Lum", base: "5-socket axe, scepter or hammer", tier: "endgame", effect: "Level 9 Fanaticism — for summoners and mercenaries." },
  { name: "Last Wish", runes: "Jah · Mal · Jah · Sur · Jah · Ber", base: "6-socket sword, hammer or axe", tier: "endgame", effect: "Might aura, Life Tap and 20% Crushing Blow." },
  { name: "Fury", runes: "Jah · Gul · Eth", base: "3-socket weapon", tier: "endgame", effect: "Fury, Open Wounds and very high damage." },
  { name: "Silence", runes: "Dol · Eld · Hel · Ist · Tir · Vex", base: "6-socket weapon", tier: "endgame", effect: "+2 skills, 20% FHR, huge resistances." },
  { name: "Hand of Justice", runes: "Sur · Cham · Amn · Lo", base: "4-socket weapon", tier: "endgame", effect: "-20% enemy fire resistance and Holy Fire." },
  { name: "Eternity", runes: "Amn · Ber · Ist · Sol · Sur", base: "5-socket melee weapon", tier: "endgame", effect: "Indestructible, Revive charges, cannot be frozen." },
  { name: "Honor", runes: "Amn · El · Ith · Tir · Sol", base: "5-socket melee weapon", tier: "levelling", effect: "+1 skills, 25% Deadly Strike, life leech." },
  { name: "Strength", runes: "Amn · Tir", base: "2-socket melee weapon", tier: "levelling", effect: "25% Crushing Blow and life leech for two runes." },
  { name: "Malice", runes: "Ith · El · Eth", base: "3-socket melee weapon", tier: "levelling", effect: "Prevent Monster Heal and Open Wounds — the cheap boss weapon." },
  { name: "Black", runes: "Thul · Io · Nef", base: "3-socket club, hammer or mace", tier: "levelling", effect: "40% Crushing Blow. The cheapest Uber starter weapon." },
  { name: "King's Grace", runes: "Amn · Ral · Thul", base: "3-socket sword or scepter", tier: "levelling", effect: "+100% enhanced damage, attack rating and life leech." },
  { name: "Passion", runes: "Dol · Ort · Eld · Lem", base: "4-socket weapon", tier: "mid", effect: "+1 Zeal and Berserk as oskills." },
  { name: "Voice of Reason", runes: "Lem · Ko · El · Eld", base: "4-socket sword or hammer", tier: "mid", effect: "Frozen Orb procs and cold damage." },
  { name: "Spirit (shield)", runes: "Tal · Thul · Ort · Amn", base: "4-socket shield", tier: "mid", effect: "+2 skills, 25–35% FCR, 55% FHR on a Monarch." },
  { name: "Sanctuary", runes: "Ko · Ko · Mal", base: "3-socket shield", tier: "mid", effect: "Huge defence against missiles and resistances." },
  { name: "Splendor", runes: "Eth · Lum", base: "2-socket shield", tier: "levelling", effect: "+1 skills, 20% FCR, magic find." },
  { name: "Exile", runes: "Vex · Ohm · Ist · Dol", base: "4-socket paladin shield", tier: "endgame", effect: "Defiance aura and Life Tap on striking." },
  { name: "Phoenix", runes: "Vex · Vex · Lo · Jah", base: "4-socket weapon or shield", tier: "endgame", effect: "Redemption aura and -28% enemy fire resistance." },
  { name: "Dream", runes: "Io · Jah · Pul", base: "3-socket helm or shield", tier: "endgame", effect: "Level 15 Holy Shock — the Dream paladin's engine." },
  { name: "Dragon", runes: "Sur · Lo · Sol", base: "3-socket body armour or shield", tier: "endgame", effect: "Level 14 Holy Fire and Strength." },
  { name: "Rift", runes: "Hel · Ko · Lem · Gul", base: "4-socket scepter or polearm", tier: "mid", effect: "Frozen Orb procs on striking." },
  { name: "Chaos", runes: "Fal · Ohm · Um", base: "3-socket claw", tier: "endgame", effect: "Whirlwind on an assassin, plus cold damage." },
  { name: "Faith", runes: "Ohm · Jah · Lem · Eld", base: "4-socket bow", tier: "endgame", effect: "Level 12–15 Fanaticism and +skills." },
  { name: "Harmony", runes: "Tir · Ith · Sol · Ko", base: "4-socket bow", tier: "levelling", effect: "Vigor aura and elemental damage — the budget bow." },
  { name: "Ice", runes: "Jah · Lo · Mal", base: "4-socket bow", tier: "endgame", effect: "Holy Freeze aura and heavy cold damage." },
  { name: "Brand", runes: "Jah · Lo · Mal · Gul", base: "4-socket bow", tier: "endgame", effect: "Bone Spear and Exploding Arrow procs." },
  { name: "Wrath", runes: "Pul · Lum · Ber · Mal", base: "4-socket bow", tier: "endgame", effect: "Life Tap and Decrepify procs for a mercenary." },
  { name: "Mist", runes: "Cham · Shael · Gul · Thul · Ith", base: "5-socket bow", tier: "endgame", effect: "Concentration aura, +3 skills and 100% pierce." },
  { name: "Edge", runes: "Tir · Tal · Amn", base: "3-socket bow", tier: "levelling", effect: "Thorns aura and cheaper vendor prices — the gambling bow." },
  { name: "White", runes: "Dol · Io", base: "2-socket wand", tier: "mid", effect: "+3 Poison and Bone skills on top of the wand's own staffmods." },
  { name: "Nadir", runes: "Nef · Tir", base: "2-socket helm", tier: "levelling", effect: "Cheap defence and Cloak of Shadows charges." },
  { name: "Delirium", runes: "Lem · Ist · Io", base: "3-socket helm", tier: "mid", effect: "+2 skills, 25% MF, and Delirium procs." },
  { name: "Flickering Flame", runes: "Nef · Pul · Vex", base: "3-socket helm", tier: "endgame", effect: "+3 fire skills and -10–15% enemy fire resistance." },
  { name: "Metamorphosis", runes: "Io · Cham · Fal", base: "3-socket helm", tier: "endgame", effect: "Werewolf and Werebear skill bonuses for shapeshifters." },
  { name: "Plague", runes: "Cham · Shael · Um", base: "3-socket sword, dagger or claw", tier: "endgame", effect: "Cleansing aura, Lower Resist procs, -23% enemy poison resistance." },
  { name: "Mosaic", runes: "Mal · Gul · Amn", base: "3-socket claw", tier: "endgame", effect: "Finishers keep Martial Arts charges. The whole Mosaic build." },
  { name: "Pattern", runes: "Tal · Ort · Thul", base: "3-socket claw", tier: "levelling", effect: "+15% all resistance and elemental damage for a levelling assassin." },
  { name: "Obedience", runes: "Hel · Ko · Thul · Eth · Fal", base: "5-socket polearm", tier: "mid", effect: "Crushing Blow and huge damage on a mercenary." },
  { name: "Infinity", runes: "Ber · Mal · Ber · Ist", base: "4-socket polearm or spear", tier: "endgame", effect: "Level 12 Conviction. The lightning build enabler." },
  { name: "Insight (staff)", runes: "Ral · Tir · Tal · Sol", base: "4-socket staff", tier: "levelling", effect: "Meditation for a caster who does not want a polearm mercenary." }
];

const RUNE_UPGRADES = [
  ["El", "Eld", "3", ""],
  ["Eld", "Tir", "3", ""],
  ["Tir", "Nef", "3", ""],
  ["Nef", "Eth", "3", ""],
  ["Eth", "Ith", "3", ""],
  ["Ith", "Tal", "3", ""],
  ["Tal", "Ral", "3", ""],
  ["Ral", "Ort", "3", ""],
  ["Ort", "Thul", "3", ""],
  ["Thul", "Amn", "3", "chipped topaz"],
  ["Amn", "Sol", "2", ""],
  ["Sol", "Shael", "2", ""],
  ["Shael", "Dol", "2", ""],
  ["Dol", "Hel", "3", "chipped emerald"],
  ["Hel", "Io", "2", ""],
  ["Io", "Lum", "2", ""],
  ["Lum", "Ko", "2", ""],
  ["Ko", "Fal", "3", "chipped sapphire"],
  ["Fal", "Lem", "2", ""],
  ["Lem", "Pul", "2", ""],
  ["Pul", "Um", "3", "chipped diamond"],
  ["Um", "Mal", "2", ""],
  ["Mal", "Ist", "2", ""],
  ["Ist", "Gul", "2", ""],
  ["Gul", "Vex", "2", ""],
  ["Vex", "Ohm", "2", ""],
  ["Ohm", "Lo", "2", ""],
  ["Lo", "Sur", "2", ""],
  ["Sur", "Ber", "2", ""],
  ["Ber", "Jah", "2", ""],
  ["Jah", "Cham", "2", ""],
  ["Cham", "Zod", "2", ""]
];

const RUNE_FARMING = [
  { name: "The Countess", where: "Forgotten Tower 5, Black Marsh — Act I", range: "Normal El–Ral · Nightmare to Io · Hell to Ist", how: "Her bonus rune drop fires on top of normal loot, so keep the player count low (1–2) and the run short. Thirty to sixty seconds door to door, and she drops Keys of Terror too." },
  { name: "The Hellforge", where: "River of Flame — Act IV quest", range: "Normal El–Amn · Nightmare Sol–Um · Hell Hel–Gul", how: "One rune per character per difficulty, with equal odds across the whole range. A rushed Act IV mule is a guaranteed shot at Gul." },
  { name: "Lower Kurast superchests", where: "Lower Kurast — Act III, Hell", range: "High runes, up to Ber", how: "Set /players 7–8 offline, open the huts and the campfire stash, and leave. No kills required, twenty to thirty seconds a run, and a fixed map is worth re-rolling for." },
  { name: "The Cow Level", where: "Secret Cow Level — Act I, Hell", range: "Every rune in the game, Zod included", how: "Density instead of targeting. Five to eight minutes a clear, and only worth it on a build that kills the whole screen." },
  { name: "Travincal & Chaos Sanctuary", where: "Act III and Act IV — Hell", range: "Every rune the area level allows", how: "High-level monsters packed into short, repeatable runs. Travincal also pays gold and charms; Chaos adds seal bosses and Diablo." },
  { name: "Terror Zones", where: "Hourly rotation — Hell, after Baal", range: "Every rune, plus sunder charms", how: "The highest monster levels in the game. Farm the Terror Zone your build clears fastest, not the one with the best reputation." }
];

const SUNDERS = [
  { name: "Black Cleft", breaks: "Magic", penalty: "Magic resistance -45% to -65%", note: "For Hammerdins, bone necromancers and anything magic-based." },
  { name: "Bone Break", breaks: "Physical", penalty: "Physical damage taken +10% to +20%", note: "For melee, bowazons and physical mercenaries. Hurts against hard hitters." },
  { name: "Cold Rupture", breaks: "Cold", penalty: "Cold resistance -70% to -90%", note: "Blizzard sorceresses barely notice the penalty and gain the world." },
  { name: "Crack of the Heavens", breaks: "Lightning", penalty: "Lightning resistance -70% to -90%", note: "Pairs with Infinity and Griffon's for lightning builds." },
  { name: "Flame Rift", breaks: "Fire", penalty: "Fire resistance -70% to -90%", note: "Fire sorceresses and fire druids, who otherwise cannot farm Hell." },
  { name: "Rotting Fissure", breaks: "Poison", penalty: "Poison resistance -70% to -90%", note: "Poison necromancers, plus anyone running Venom." }
];

const AREAS = [
  { act: "I", name: "Mausoleum", from: "Burial Grounds", note: "No cold immunes worth mentioning" },
  { act: "I", name: "Underground Passage Level 2", from: "Stony Field", note: "Added in patch 2.4" },
  { act: "I", name: "The Pit, Levels 1–2", from: "Tamoe Highland", note: "The classic starter farm" },
  { act: "II", name: "Stony Tomb, Levels 1–2", from: "Rocky Waste", note: "Added in patch 2.4, wide open" },
  { act: "II", name: "Maggot Lair Level 3", from: "Far Oasis", note: "Tight corridors" },
  { act: "II", name: "Ancient Tunnels", from: "Lost City", note: "No natural cold immunes" },
  { act: "III", name: "Arachnid Lair", from: "Spider Forest", note: "Added in patch 2.4" },
  { act: "III", name: "Swampy Pit, Levels 1–3", from: "Flayer Jungle", note: "Added in patch 2.4" },
  { act: "III", name: "Sewers Levels 1–2", from: "Kurast Bazaar", note: "Added in patch 2.4" },
  { act: "III", name: "Ruined Temple / Disused Fane", from: "Kurast Bazaar", note: "Small, quick, good for lightning" },
  { act: "III", name: "Forgotten Temple / Reliquary", from: "Upper Kurast", note: "Compact layouts" },
  { act: "IV", name: "River of Flame", from: "River of Flame waypoint", note: "Good density on the way to Chaos" },
  { act: "IV", name: "Chaos Sanctuary", from: "River of Flame waypoint", note: "The best all-round farm in the game" },
  { act: "V", name: "Abaddon", from: "Frigid Highlands", note: "Added in patch 2.4" },
  { act: "V", name: "Pit of Acheron", from: "Arreat Plateau", note: "Added in patch 2.4" },
  { act: "V", name: "Drifter Cavern", from: "Glacial Trail", note: "Added in patch 2.4" },
  { act: "V", name: "Infernal Pit", from: "Frozen Tundra", note: "Added in patch 2.4" },
  { act: "V", name: "Icy Cellar", from: "Ancients' Way", note: "Added in patch 2.4" },
  { act: "V", name: "Worldstone Keep, Levels 1–3", from: "Worldstone Keep waypoint", note: "Dense and dangerous" },
  { act: "V", name: "Throne of Destruction", from: "Worldstone Keep Level 3", note: "Baal runs" }
];

const CLASS_ORDER = ["Amazon", "Assassin", "Barbarian", "Druid", "Necromancer", "Paladin", "Sorceress"];

/* ============================================================
   CHRONICLES — first-person memoirs, written years after the run.
   Each one is a solo self-found character, tied to a build.
   ============================================================ */

const CHRONICLES = [
  {
    id: "last-light",
    title: "The Last Light of the Rogue Encampment",
    character: "Cael",
    className: "Paladin",
    build: "hammerdin",
    era: "Normal to Hell · solo self-found",
    tagline: "A paladin remembers the hammer he made out of a crystal sword, and the years he spent walking because he never found a Jah.",
    quote: "We did not save the world. We kept one road open, and that was enough for the people on it.",
    sheet: [
      ["Run", "Solo self-found · softcore"],
      ["Level reached", "91"],
      ["Deaths", "Six, two of them in the same doorway"],
      ["Signature item", "A Spirit Monarch found in the Pit"],
      ["Never owned", "Enigma, Infinity, a single Ber"]
    ],
    chapters: [
      {
        title: "I. The Den",
        body: `
          <p>I am writing this a long way from the Rogue Encampment, and the first thing I remember is not the Den of Evil. It is the sound. A blessed hammer does not ring like a sword — it hums, low and wrong, like a wasp trapped in a jar. I was nineteen, I owned a cracked sash and one chipped sapphire, and I thought it was the most beautiful thing I had ever heard.</p>
          <p>The Den took me four attempts. Corpsefire killed me twice in the same doorway, because I kept trying to trade blows with him instead of walking backwards. That was the first lesson and I have never lost it: the hammer does not care how brave you are. It only cares where you are standing.</p>
          <p>Kashya lent me a mercenary and I gave her a name I will not write down here. She died in the Stony Field and I did not hire another for a month. That is not a hero's beginning. It is the truth of one.</p>
        `
      },
      {
        title: "II. The Countess's arithmetic",
        body: `
          <p>The Forgotten Tower taught me arithmetic. Tal and Eth make Stealth. Ral and Ort make Ancient's Pledge. Three of one rune makes one of the next, and none of it is free. I ran that tower forty-one times in an evening, and by the end I could tell a rune drop from a gem drop without looking at it.</p>
          <p>My first Spirit went into a crystal sword because I did not know any better, and it carried me through Nightmare like a small miracle. The second went into a Monarch I found in the Pit — 156 Strength I did not have, so I wore a Strength runeword and two rings that had no business being on a paladin, and I hit the number anyway.</p>
          <p>Nightmare taught me that resistance is not a stat. It is a permission. You do not get to stand in the River of Flame until the number is positive.</p>
        `
      },
      {
        title: "III. Walking",
        body: `
          <p>Everyone told me the build begins with Enigma. Mine never did. I never found a Jah and I never traded for one, so I walked. I walked to the Pit, I walked to Chaos, I walked to the Throne and back, and I learned the shape of every map in the game the way you learn a house you have lived in.</p>
          <p>The Black Cleft came out of a champion pack in the Pit on a Tuesday, and I did not know what it was until I read it twice. After that, Hell stopped being a list of places I was not allowed to go.</p>
          <p>I killed Baal at ninety-one, alone, in a room with nobody in it, and then I stood there for a while because there was nothing left to do. That is the part the songs leave out. The last light in the encampment is not a victory. It is a lamp somebody has to keep filling.</p>
        `
      }
    ],
    closing: `<p>I have told this story badly before, at tables where the beer was better than the listeners. Here is the true version. I was not chosen, I was not the strongest, and I never once had the best gear. I simply refused to stop walking. If you find this written down, know that Sanctuary does not remember us. That is why I wrote it.</p>`
  },
  {
    id: "cold-remembers",
    title: "What the Cold Remembers",
    character: "Ilsa",
    className: "Sorceress",
    build: "blizzard",
    era: "Normal to Hell · solo, no party ever",
    tagline: "A sorceress who never once grouped, and what two hundred hours in a hole under a lost city taught her about being the only witness.",
    quote: "Nobody watched me kill Baal. That is the part nobody tells you about playing alone.",
    sheet: [
      ["Run", "Solo self-found · softcore"],
      ["Level reached", "84"],
      ["Deaths", "Eleven, four of them to dolls"],
      ["Signature item", "Death's Fathom, Ancient Tunnels"],
      ["Never owned", "Infinity, a torch"]
    ],
    chapters: [
      {
        title: "I. A knife and a bad idea",
        body: `
          <p>A sorceress at level eight is the most fragile thing in Sanctuary. I had Ice Bolt, a cracked buckler, and a habit of standing exactly where the archers wanted me. The Cold Plains taught me to move. The Cave taught me to leave.</p>
          <p>What I remember most about the early game is the quiet. No party chat, nobody to tell me the Countess was two rooms further, nobody to carry me through Duriel. Every waypoint I reached, I reached alone, and I still remember the order I reached them in.</p>
        `
      },
      {
        title: "II. The tunnels under the lost city",
        body: `
          <p>Ancient Tunnels was the first place that felt like mine. No cold immunes worth worrying about, a waypoint that never moved, and a layout I could run half asleep. I put two hundred hours into that hole in the ground, and it gave me everything I owned.</p>
          <p>The Cold Rupture came out of a champion in a Terror Zone on a night I nearly logged off. I remember the resistance penalty more than the drop: suddenly I had to rebuild the whole character around one charm, ring by ring, and I did it.</p>
          <p>Blizzard is a strange spell to live with. You do not aim it so much as predict, and after a while you are predicting monsters you have not met yet.</p>
        `
      },
      {
        title: "III. Nobody watched",
        body: `
          <p>I killed Hell Baal at eighty-four with a mercenary who had died twice in the Throne and an inventory full of charms I could not bear to drop. There was nobody in the game to see it. There is no achievement for it.</p>
          <p>That is what solo play is, in the end. You become the only witness to your own run. Which is, I think, why I started writing it down.</p>
        `
      }
    ],
    closing: `<p>If you play alone, keep a record. Not for anyone else — because in twenty years you will not remember which item came from which night, and you will want to.</p>`
  },
  {
    id: "bone-orchard",
    title: "The Bone Orchard",
    character: "Ovid",
    className: "Necromancer",
    build: "summoner",
    era: "Normal to Hell · solo self-found",
    tagline: "A summoner who named every skeleton, and the arithmetic of an army that dies faster than you can raise it.",
    quote: "I named them all. That was the mistake, and I would make it again.",
    sheet: [
      ["Run", "Solo self-found · softcore"],
      ["Level reached", "88"],
      ["Deaths", "Three"],
      ["Signature item", "Arm of King Leoric, Act I Nightmare"],
      ["Never owned", "Beast, Enigma"]
    ],
    chapters: [
      {
        title: "I. The orchard",
        body: `
          <p>Everyone says the summoner is the easy start. It is not easy. It is patient. At level one you have a wand and a bad attitude, and by level twelve you have four skeletons who cannot find a doorway.</p>
          <p>I named them. Not aloud, not where anyone could hear, but I named them, and after that every death in the Cold Plains was a small funeral. The army is the build. You do not get to treat it like a number.</p>
        `
      },
      {
        title: "II. The first corpse",
        body: `
          <p>Corpse Explosion changed how I played the game. Before it I was a shepherd. After it I was a man standing in a field of opportunities, and every corpse was one.</p>
          <p>Amplify Damage, then the first body, then the chain. I cleared Chaos Sanctuary in gear I would not show a merchant, and I did it without a single trade.</p>
        `
      },
      {
        title: "III. What outlives the battle",
        body: `
          <p>Hell is where the army starts dying faster than you can replace it, and you learn to fight with whatever is still standing. I finished the game with two skeletons, a clay golem, and a revived monster I had grown oddly fond of.</p>
          <p>I never had a mercenary who survived a whole act. I stopped hiring them. The dead do not ask for a share of the gold.</p>
        `
      }
    ],
    closing: `<p>People say the necromancer is the loneliest class. They are wrong. It is the only class that is never alone — it is simply surrounded by things that will not remember it. That is a different kind of loneliness, and it is the one I know.</p>`
  }
];

/* Prompts for the chronicle starter — for the table, not the game. */
const CHRONICLE_PROMPTS = {
  early: [
    "The Den of Evil is cleared and you are standing outside the Rogue Encampment in the rain with a cracked sash and one chipped gem. What did you leave behind, and who did you not say goodbye to?",
    "You are level {level}. Your first runeword failed because the base had three sockets instead of four, and the sun is going down. Who do you blame, and what do you do with the failure?",
    "Someone in town asks why you keep going back into the Cold Plains alone. What do you tell them, and what is the truth?",
    "You have twelve gold, a cracked buckler and a plan. Write the plan in the character's own words.",
    "The Countess has dropped the same rune nine times. Write the sentence you say out loud, alone, in the Forgotten Tower.",
    "Your mercenary dies in a doorway you have walked through a hundred times. What do you say to the body before you move on?"
  ],
  mid: [
    "Nightmare is easier than it should be, and that frightens you. What did you stop being careful about?",
    "You find the item you have hunted for six weeks. Write the moment after the excitement, when you are alone with it and it is just an object again.",
    "The waypoint is lit, the stash is full, and nobody knows where you are. Write the entry for tonight.",
    "You respec for the first time. What did you give up, and what did you tell yourself about it?",
    "You are standing in the River of Flame with positive resistances for the first time. What does it cost you to keep them?"
  ],
  late: [
    "Hell is quiet. Your build works. Nobody is watching. What keeps you going back in?",
    "You have killed the same boss two hundred times. Write about the two hundred and first.",
    "The torch rolls for the wrong class. Describe the walk back to town, and what you do with it.",
    "You are level 91 and the character sheet no longer changes. What is the story you tell about the run when someone asks?",
    "You find the last item on the list, and the list is finished. Write the silence after it.",
    "You are telling this story years later. What is the one detail you refuse to leave out, and why?"
  ]
};

/* ============================================================
   SKILL TREES — every class, every skill, in the game's own order
   [name, tree index (0-2), row (0-5), column (0-2), required level, prerequisites]
   Layout, levels and prerequisites from the D2R skills/skilldesc data.
   ============================================================ */

const SKILL_TREES = {
  Amazon: {
    trees: ["Bow and Crossbow", "Passive and Magic", "Javelin and Spear"],
    skills: [
      ["Magic Arrow", 0, 0, 1, 1, []],
      ["Fire Arrow", 0, 0, 2, 1, []],
      ["Cold Arrow", 0, 1, 0, 6, []],
      ["Multiple Shot", 0, 1, 1, 6, ["Magic Arrow"]],
      ["Exploding Arrow", 0, 2, 2, 12, ["Fire Arrow", "Multiple Shot"]],
      ["Ice Arrow", 0, 3, 0, 18, ["Cold Arrow"]],
      ["Guided Arrow", 0, 3, 1, 18, ["Cold Arrow", "Multiple Shot"]],
      ["Strafe", 0, 4, 1, 24, ["Guided Arrow"]],
      ["Immolation Arrow", 0, 4, 2, 24, ["Exploding Arrow"]],
      ["Freezing Arrow", 0, 5, 0, 30, ["Ice Arrow"]],
      ["Inner Sight", 1, 0, 0, 1, []],
      ["Critical Strike", 1, 0, 2, 1, []],
      ["Dodge", 1, 1, 1, 6, []],
      ["Slow Missiles", 1, 2, 0, 12, ["Inner Sight"]],
      ["Avoid", 1, 2, 1, 12, ["Dodge"]],
      ["Penetrate", 1, 3, 2, 18, ["Critical Strike"]],
      ["Decoy", 1, 4, 0, 24, ["Slow Missiles"]],
      ["Evade", 1, 4, 1, 24, ["Avoid"]],
      ["Valkyrie", 1, 5, 0, 30, ["Decoy", "Evade"]],
      ["Pierce", 1, 5, 2, 30, ["Penetrate"]],
      ["Jab", 2, 0, 0, 1, []],
      ["Power Strike", 2, 1, 1, 6, ["Jab"]],
      ["Poison Javelin", 2, 1, 2, 6, []],
      ["Impale", 2, 2, 0, 12, ["Jab"]],
      ["Lightning Bolt", 2, 2, 2, 12, ["Poison Javelin"]],
      ["Charged Strike", 2, 3, 1, 18, ["Power Strike", "Lightning Bolt"]],
      ["Plague Javelin", 2, 3, 2, 18, ["Lightning Bolt"]],
      ["Fend", 2, 4, 0, 24, ["Impale"]],
      ["Lightning Strike", 2, 5, 1, 30, ["Charged Strike"]],
      ["Lightning Fury", 2, 5, 2, 30, ["Plague Javelin"]],
    ]
  },
  Assassin: {
    trees: ["Traps", "Shadow Disciplines", "Martial Arts"],
    skills: [
      ["Fire Blast", 0, 0, 1, 1, []],
      ["Shock Web", 0, 1, 0, 6, ["Fire Blast"]],
      ["Blade Sentinel", 0, 1, 2, 6, []],
      ["Charged Bolt Sentry", 0, 2, 0, 12, ["Shock Web"]],
      ["Wake of Fire", 0, 2, 1, 12, ["Fire Blast"]],
      ["Blade Fury", 0, 3, 2, 18, ["Blade Sentinel", "Wake of Fire"]],
      ["Lightning Sentry", 0, 4, 0, 24, ["Charged Bolt Sentry"]],
      ["Wake of Inferno", 0, 4, 1, 24, ["Wake of Fire"]],
      ["Death Sentry", 0, 5, 0, 30, ["Lightning Sentry"]],
      ["Blade Shield", 0, 5, 2, 30, ["Blade Fury"]],
      ["Claw Mastery", 1, 0, 1, 1, []],
      ["Psychic Hammer", 1, 0, 2, 1, []],
      ["Burst of Speed", 1, 1, 0, 6, ["Claw Mastery"]],
      ["Weapon Block", 1, 2, 1, 12, ["Claw Mastery"]],
      ["Cloak of Shadows", 1, 2, 2, 12, ["Psychic Hammer"]],
      ["Fade", 1, 3, 0, 18, ["Burst of Speed"]],
      ["Shadow Warrior", 1, 3, 1, 18, ["Cloak of Shadows", "Weapon Block"]],
      ["Mind Blast", 1, 4, 2, 24, ["Cloak of Shadows"]],
      ["Venom", 1, 5, 0, 30, ["Fade"]],
      ["Shadow Master", 1, 5, 1, 30, ["Shadow Warrior"]],
      ["Tiger Strike", 2, 0, 1, 1, []],
      ["Dragon Talon", 2, 0, 2, 1, []],
      ["Fists of Fire", 2, 1, 0, 6, []],
      ["Dragon Claw", 2, 1, 2, 6, ["Dragon Talon"]],
      ["Cobra Strike", 2, 2, 1, 12, ["Tiger Strike"]],
      ["Claws of Thunder", 2, 3, 0, 18, ["Fists of Fire"]],
      ["Dragon Tail", 2, 3, 2, 18, ["Dragon Claw"]],
      ["Blades of Ice", 2, 4, 0, 24, ["Claws of Thunder"]],
      ["Dragon Flight", 2, 4, 2, 24, ["Dragon Tail"]],
      ["Phoenix Strike", 2, 5, 1, 30, ["Cobra Strike", "Blades of Ice"]],
    ]
  },
  Barbarian: {
    trees: ["Combat Skills", "Masteries", "Warcries"],
    skills: [
      ["Bash", 0, 0, 1, 1, []],
      ["Leap", 0, 1, 0, 6, []],
      ["Double Swing", 0, 1, 2, 6, ["Bash"]],
      ["Stun", 0, 2, 1, 12, ["Bash"]],
      ["Double Throw", 0, 2, 2, 12, ["Double Swing"]],
      ["Leap Attack", 0, 3, 0, 18, ["Leap"]],
      ["Concentrate", 0, 3, 1, 18, ["Stun"]],
      ["Frenzy", 0, 4, 2, 24, ["Double Throw"]],
      ["Whirlwind", 0, 5, 0, 30, ["Leap Attack", "Concentrate"]],
      ["Berserk", 0, 5, 1, 30, ["Concentrate"]],
      ["Blade Mastery", 1, 0, 0, 1, []],
      ["Axe Mastery", 1, 0, 1, 1, []],
      ["Mace Mastery", 1, 0, 2, 1, []],
      ["Polearm Mastery", 1, 1, 0, 6, []],
      ["Throwing Mastery", 1, 1, 1, 6, []],
      ["Spear Mastery", 1, 1, 2, 6, []],
      ["Increased Stamina", 1, 2, 0, 12, []],
      ["Iron Skin", 1, 3, 2, 18, []],
      ["Increased Speed", 1, 4, 0, 24, ["Increased Stamina"]],
      ["Natural Resistance", 1, 5, 2, 30, ["Iron Skin"]],
      ["Howl", 2, 0, 0, 1, []],
      ["Find Potion", 2, 0, 2, 1, []],
      ["Taunt", 2, 1, 0, 6, ["Howl"]],
      ["Shout", 2, 1, 1, 6, ["Howl"]],
      ["Find Item", 2, 2, 2, 12, ["Find Potion"]],
      ["Battle Cry", 2, 3, 0, 18, ["Taunt"]],
      ["Battle Orders", 2, 4, 1, 24, ["Shout"]],
      ["Grim Ward", 2, 4, 2, 24, ["Find Item"]],
      ["War Cry", 2, 5, 0, 30, ["Battle Cry", "Battle Orders"]],
      ["Battle Command", 2, 5, 1, 30, ["Battle Orders"]],
    ]
  },
  Druid: {
    trees: ["Summoning", "Shape Shifting", "Elemental"],
    skills: [
      ["Raven", 0, 0, 1, 1, []],
      ["Poison Creeper", 0, 0, 2, 1, []],
      ["Oak Sage", 0, 1, 0, 6, []],
      ["Summon Spirit Wolf", 0, 1, 1, 6, ["Raven"]],
      ["Carrion Vine", 0, 2, 2, 12, ["Poison Creeper"]],
      ["Heart of Wolverine", 0, 3, 0, 18, ["Oak Sage"]],
      ["Summon Dire Wolf", 0, 3, 1, 18, ["Oak Sage", "Summon Spirit Wolf"]],
      ["Solar Creeper", 0, 4, 2, 24, ["Carrion Vine"]],
      ["Spirit of Barbs", 0, 5, 0, 30, ["Heart of Wolverine"]],
      ["Summon Grizzly", 0, 5, 1, 30, ["Summon Dire Wolf"]],
      ["Werewolf", 1, 0, 0, 1, []],
      ["Lycanthropy", 1, 0, 1, 1, ["Werewolf"]],
      ["Werebear", 1, 1, 2, 6, []],
      ["Feral Rage", 1, 2, 0, 12, ["Werewolf"]],
      ["Maul", 1, 2, 2, 12, ["Werebear"]],
      ["Rabies", 1, 3, 0, 18, ["Feral Rage"]],
      ["Fire Claws", 1, 3, 1, 18, ["Feral Rage", "Maul"]],
      ["Hunger", 1, 4, 1, 24, ["Fire Claws"]],
      ["Shock Wave", 1, 4, 2, 24, ["Maul"]],
      ["Fury", 1, 5, 0, 30, ["Rabies"]],
      ["Firestorm", 2, 0, 0, 1, []],
      ["Molten Boulder", 2, 1, 0, 6, ["Firestorm"]],
      ["Arctic Blast", 2, 1, 2, 6, []],
      ["Fissure", 2, 2, 0, 12, ["Molten Boulder"]],
      ["Cyclone Armor", 2, 2, 2, 12, ["Arctic Blast"]],
      ["Twister", 2, 3, 1, 18, ["Cyclone Armor"]],
      ["Volcano", 2, 4, 0, 24, ["Fissure"]],
      ["Tornado", 2, 4, 1, 24, ["Twister"]],
      ["Armageddon", 2, 5, 0, 30, ["Volcano"]],
      ["Hurricane", 2, 5, 1, 30, ["Tornado"]],
    ]
  },
  Necromancer: {
    trees: ["Curses", "Poison and Bone", "Summoning"],
    skills: [
      ["Amplify Damage", 0, 0, 1, 1, []],
      ["Dim Vision", 0, 1, 0, 6, []],
      ["Weaken", 0, 1, 2, 6, ["Amplify Damage"]],
      ["Iron Maiden", 0, 2, 1, 12, ["Amplify Damage"]],
      ["Terror", 0, 2, 2, 12, ["Weaken"]],
      ["Confuse", 0, 3, 0, 18, ["Dim Vision"]],
      ["Life Tap", 0, 3, 1, 18, ["Iron Maiden"]],
      ["Attract", 0, 4, 0, 24, ["Confuse"]],
      ["Decrepify", 0, 4, 2, 24, ["Terror"]],
      ["Lower Resist", 0, 5, 1, 30, ["Life Tap", "Decrepify"]],
      ["Teeth", 1, 0, 1, 1, []],
      ["Bone Armor", 1, 0, 2, 1, []],
      ["Poison Dagger", 1, 1, 0, 6, []],
      ["Corpse Explosion", 1, 1, 1, 6, ["Teeth"]],
      ["Bone Wall", 1, 2, 2, 12, ["Bone Armor"]],
      ["Poison Explosion", 1, 3, 0, 18, ["Poison Dagger", "Corpse Explosion"]],
      ["Bone Spear", 1, 3, 1, 18, ["Corpse Explosion"]],
      ["Bone Prison", 1, 4, 2, 24, ["Bone Wall", "Bone Spear"]],
      ["Poison Nova", 1, 5, 0, 30, ["Poison Explosion"]],
      ["Bone Spirit", 1, 5, 1, 30, ["Bone Spear"]],
      ["Skeleton Mastery", 2, 0, 0, 1, ["Raise Skeleton"]],
      ["Raise Skeleton", 2, 0, 2, 1, []],
      ["Clay Golem", 2, 1, 1, 6, []],
      ["Golem Mastery", 2, 2, 0, 12, ["Clay Golem"]],
      ["Raise Skeletal Mage", 2, 2, 2, 12, ["Raise Skeleton"]],
      ["Blood Golem", 2, 3, 1, 18, ["Clay Golem"]],
      ["Summon Resist", 2, 4, 0, 24, ["Golem Mastery"]],
      ["Iron Golem", 2, 4, 1, 24, ["Blood Golem"]],
      ["Fire Golem", 2, 5, 1, 30, ["Iron Golem"]],
      ["Revive", 2, 5, 2, 30, ["Raise Skeletal Mage", "Iron Golem"]],
    ]
  },
  Paladin: {
    trees: ["Combat Skills", "Offensive Auras", "Defensive Auras"],
    skills: [
      ["Sacrifice", 0, 0, 0, 1, []],
      ["Smite", 0, 0, 2, 1, []],
      ["Holy Bolt", 0, 1, 1, 6, []],
      ["Zeal", 0, 2, 0, 12, ["Sacrifice"]],
      ["Charge", 0, 2, 2, 12, ["Smite"]],
      ["Vengeance", 0, 3, 0, 18, ["Zeal"]],
      ["Blessed Hammer", 0, 3, 1, 18, ["Holy Bolt"]],
      ["Conversion", 0, 4, 0, 24, ["Vengeance"]],
      ["Holy Shield", 0, 4, 2, 24, ["Charge", "Blessed Hammer"]],
      ["Fist of the Heavens", 0, 5, 1, 30, ["Blessed Hammer", "Conversion"]],
      ["Might", 1, 0, 0, 1, []],
      ["Holy Fire", 1, 1, 1, 6, ["Might"]],
      ["Thorns", 1, 1, 2, 6, []],
      ["Blessed Aim", 1, 2, 0, 12, ["Might"]],
      ["Concentration", 1, 3, 0, 18, ["Blessed Aim"]],
      ["Holy Freeze", 1, 3, 1, 18, ["Holy Fire"]],
      ["Holy Shock", 1, 4, 1, 24, ["Holy Freeze"]],
      ["Sanctuary", 1, 4, 2, 24, ["Thorns", "Holy Freeze"]],
      ["Fanaticism", 1, 5, 0, 30, ["Concentration"]],
      ["Conviction", 1, 5, 2, 30, ["Sanctuary"]],
      ["Prayer", 2, 0, 0, 1, []],
      ["Resist Fire", 2, 0, 2, 1, []],
      ["Defiance", 2, 1, 1, 6, []],
      ["Resist Cold", 2, 1, 2, 6, []],
      ["Cleansing", 2, 2, 0, 12, ["Prayer"]],
      ["Resist Lightning", 2, 2, 2, 12, []],
      ["Vigor", 2, 3, 1, 18, ["Cleansing", "Defiance"]],
      ["Meditation", 2, 4, 0, 24, ["Cleansing"]],
      ["Redemption", 2, 5, 1, 30, ["Vigor"]],
      ["Salvation", 2, 5, 2, 30, []],
    ]
  },
  Sorceress: {
    trees: ["Fire", "Lightning", "Cold"],
    skills: [
      ["Fire Bolt", 0, 0, 1, 1, []],
      ["Warmth", 0, 0, 2, 1, []],
      ["Inferno", 0, 1, 0, 6, []],
      ["Blaze", 0, 2, 0, 12, ["Inferno"]],
      ["Fire Ball", 0, 2, 1, 12, ["Fire Bolt"]],
      ["Fire Wall", 0, 3, 0, 18, ["Blaze"]],
      ["Enchant", 0, 3, 2, 18, ["Warmth", "Fire Ball"]],
      ["Meteor", 0, 4, 1, 24, ["Fire Ball", "Fire Wall"]],
      ["Fire Mastery", 0, 5, 1, 30, []],
      ["Hydra", 0, 5, 2, 30, ["Enchant"]],
      ["Charged Bolt", 1, 0, 1, 1, []],
      ["Static Field", 1, 1, 0, 6, []],
      ["Telekinesis", 1, 1, 2, 6, []],
      ["Nova", 1, 2, 0, 12, ["Static Field"]],
      ["Lightning", 1, 2, 1, 12, ["Charged Bolt"]],
      ["Chain Lightning", 1, 3, 1, 18, ["Lightning"]],
      ["Teleport", 1, 3, 2, 18, ["Telekinesis"]],
      ["Thunder Storm", 1, 4, 0, 24, ["Nova", "Chain Lightning"]],
      ["Energy Shield", 1, 4, 2, 24, ["Teleport", "Chain Lightning"]],
      ["Lightning Mastery", 1, 5, 1, 30, []],
      ["Ice Bolt", 2, 0, 1, 1, []],
      ["Frozen Armor", 2, 0, 2, 1, []],
      ["Frost Nova", 2, 1, 0, 6, []],
      ["Ice Blast", 2, 1, 1, 6, ["Ice Bolt"]],
      ["Shiver Armor", 2, 2, 2, 12, ["Ice Blast", "Frozen Armor"]],
      ["Glacial Spike", 2, 3, 1, 18, ["Ice Blast"]],
      ["Blizzard", 2, 4, 0, 24, ["Frost Nova", "Glacial Spike"]],
      ["Chilling Armor", 2, 4, 2, 24, ["Shiver Armor"]],
      ["Frozen Orb", 2, 5, 0, 30, ["Blizzard"]],
      ["Cold Mastery", 2, 5, 1, 30, []],
    ]
  },
  Warlock: {
    trees: ["Demon", "Eldritch", "Chaos"],
    skills: [
      ["Demonic Mastery", 0, 0, 0, 1, ["Summon Goatman"]],
      ["Summon Goatman", 0, 0, 2, 1, []],
      ["Blood Oath", 0, 1, 0, 6, ["Demonic Mastery"]],
      ["Death Mark", 0, 1, 1, 6, ["Summon Goatman"]],
      ["Summon Tainted", 0, 2, 2, 12, ["Summon Goatman"]],
      ["Blood Boil", 0, 3, 1, 18, ["Death Mark"]],
      ["Summon Defiler", 0, 3, 2, 18, ["Summon Tainted"]],
      ["Engorge", 0, 4, 1, 24, ["Blood Boil"]],
      ["Consume", 0, 5, 0, 30, ["Blood Oath"]],
      ["Bind Demon", 0, 5, 2, 30, ["Engorge", "Summon Defiler"]],
      ["Levitation Mastery", 1, 0, 0, 1, []],
      ["Hex: Bane", 1, 0, 2, 1, []],
      ["Cleave", 1, 1, 1, 6, ["Levitation Mastery"]],
      ["Echoing Strike", 1, 2, 0, 12, ["Levitation Mastery"]],
      ["Hex: Purge", 1, 2, 2, 12, ["Hex: Bane"]],
      ["Blade Warp", 1, 3, 0, 18, ["Echoing Strike"]],
      ["Psychic Ward", 1, 3, 1, 18, ["Cleave"]],
      ["Eldritch Blast", 1, 4, 1, 24, ["Psychic Ward"]],
      ["Hex: Siphon", 1, 4, 2, 24, ["Hex: Purge"]],
      ["Mirrored Blades", 1, 5, 1, 30, ["Blade Warp", "Eldritch Blast"]],
      ["Miasma Bolt", 2, 0, 2, 1, []],
      ["Ring of Fire", 2, 1, 0, 6, []],
      ["Sigil: Lethargy", 2, 1, 1, 6, []],
      ["Sigil: Rancor", 2, 2, 1, 12, ["Sigil: Lethargy"]],
      ["Miasma Chain", 2, 2, 2, 12, ["Miasma Bolt"]],
      ["Flame Wave", 2, 3, 0, 18, ["Ring of Fire"]],
      ["Sigil: Death", 2, 4, 1, 24, ["Sigil: Rancor"]],
      ["Enhanced Entropy", 2, 4, 2, 24, ["Miasma Chain"]],
      ["Apocalypse", 2, 5, 0, 30, ["Flame Wave", "Sigil: Death"]],
      ["Abyss", 2, 5, 2, 30, ["Enhanced Entropy"]],
    ]
  }
};

/* Save-file skill order: index i is the i-th byte of the `if` block in a .d2s, one per class skill. */
const SKILL_SLOTS = {
  "Amazon":["Magic Arrow","Fire Arrow","Inner Sight","Critical Strike","Jab","Cold Arrow","Multiple Shot","Dodge","Power Strike","Poison Javelin","Exploding Arrow","Slow Missiles","Avoid","Impale","Lightning Bolt","Ice Arrow","Guided Arrow","Penetrate","Charged Strike","Plague Javelin","Strafe","Immolation Arrow","Decoy","Evade","Fend","Freezing Arrow","Valkyrie","Pierce","Lightning Strike","Lightning Fury"],"Sorceress":["Fire Bolt","Warmth","Charged Bolt","Ice Bolt","Frozen Armor","Inferno","Static Field","Telekinesis","Frost Nova","Ice Blast","Blaze","Fire Ball","Nova","Lightning","Shiver Armor","Fire Wall","Enchant","Chain Lightning","Teleport","Glacial Spike","Meteor","Thunder Storm","Energy Shield","Blizzard","Chilling Armor","Fire Mastery","Hydra","Lightning Mastery","Frozen Orb","Cold Mastery"],"Necromancer":["Amplify Damage","Teeth","Bone Armor","Skeleton Mastery","Raise Skeleton","Dim Vision","Weaken","Poison Dagger","Corpse Explosion","Clay Golem","Iron Maiden","Terror","Bone Wall","Golem Mastery","Raise Skeletal Mage","Confuse","Life Tap","Poison Explosion","Bone Spear","Blood Golem","Attract","Decrepify","Bone Prison","Summon Resist","Iron Golem","Lower Resist","Poison Nova","Bone Spirit","Fire Golem","Revive"],"Paladin":["Sacrifice","Smite","Might","Prayer","Resist Fire","Holy Bolt","Holy Fire","Thorns","Defiance","Resist Cold","Zeal","Charge","Blessed Aim","Cleansing","Resist Lightning","Vengeance","Blessed Hammer","Concentration","Holy Freeze","Vigor","Conversion","Holy Shield","Holy Shock","Sanctuary","Meditation","Fist of the Heavens","Fanaticism","Conviction","Redemption","Salvation"],"Barbarian":["Bash","Blade Mastery","Axe Mastery","Mace Mastery","Howl","Find Potion","Leap","Double Swing","Polearm Mastery","Throwing Mastery","Spear Mastery","Taunt","Shout","Stun","Double Throw","Increased Stamina","Find Item","Leap Attack","Concentrate","Iron Skin","Battle Cry","Frenzy","Increased Speed","Battle Orders","Grim Ward","Whirlwind","Berserk","Natural Resistance","War Cry","Battle Command"],"Druid":["Raven","Poison Creeper","Werewolf","Lycanthropy","Firestorm","Oak Sage","Summon Spirit Wolf","Werebear","Molten Boulder","Arctic Blast","Carrion Vine","Feral Rage","Maul","Fissure","Cyclone Armor","Heart of Wolverine","Summon Dire Wolf","Rabies","Fire Claws","Twister","Solar Creeper","Hunger","Shock Wave","Volcano","Tornado","Spirit of Barbs","Summon Grizzly","Fury","Armageddon","Hurricane"],"Assassin":["Fire Blast","Claw Mastery","Psychic Hammer","Tiger Strike","Dragon Talon","Shock Web","Blade Sentinel","Burst of Speed","Fists of Fire","Dragon Claw","Charged Bolt Sentry","Wake of Fire","Weapon Block","Cloak of Shadows","Cobra Strike","Blade Fury","Fade","Shadow Warrior","Claws of Thunder","Dragon Tail","Lightning Sentry","Wake of Inferno","Mind Blast","Blades of Ice","Dragon Flight","Death Sentry","Blade Shield","Venom","Shadow Master","Phoenix Strike"],"Warlock":["Summon Goatman","Demonic Mastery","Death Mark","Summon Tainted","Summon Defiler","Blood Oath","Engorge","Blood Boil","Consume","Bind Demon","Levitation Mastery","Eldritch Blast","Hex: Bane","Hex: Siphon","Psychic Ward","Echoing Strike","Hex: Purge","Blade Warp","Cleave","Mirrored Blades","Sigil: Lethargy","Ring of Fire","Miasma Bolt","Sigil: Rancor","Enhanced Entropy","Flame Wave","Miasma Chain","Sigil: Death","Apocalypse","Abyss"]};

/* Class starter paths: the onboarding page behind start.html. */
const CLASS_STARTERS = {
  Necromancer: {
    cls: "Necromancer",
    eyebrow: "Start here · Necromancer",
    title: "So you want to be a Necromancer",
    hook: [
      "You will die in the Rogue Encampment with a cracked wand and one skeleton, and the skeleton will be the thing that saves you.",
      "The Necromancer is the only class in Resurrected who wins by refusing to fight. You raise the dead, you curse the living, and you let the two of them settle it while you walk into the next room. Everything he needs is on the skill tree — nothing he needs has to drop, be traded for, or be found in Hell."
    ],
    archetypeIntro: "Three real builds, and they share almost no points. Pick one before you spend anything. The safe answer for a first character is the first one.",
    archetypes: [
      {
        name: "The Summoner",
        tagline: "You do not fight. You send.",
        fit: "First character · no gear · clears Hell",
        body: "Skeletons do the damage, Amplify Damage doubles it, and Corpse Explosion turns the first corpse into the whole pack. Raise Skeleton and Skeleton Mastery at 20 carry you through Hell behind a wand you bought at level 1. It is the safest solo start in the game and the one build here that never asks for a trade.",
        buildId: "summoner"
      },
      {
        name: "The Poisoner",
        tagline: "Everything rots.",
        fit: "Second character · wants one specific drop",
        body: "Poison Nova at 30, Lower Resist to strip the resistance, Corpse Explosion to clean up what the cloud leaves behind. The damage is enormous and, with a Rotting Fissure, it stops caring about immunities. The catch is Death's Web — the wand that makes it a top-tier build and one of the longest self-found hunts in the game.",
        buildId: "poison-nova"
      },
      {
        name: "The Bone caster",
        tagline: "Teeth, and then a spear.",
        fit: "Third character · you like aiming",
        body: "Bone Spear and Bone Spirit are magic damage, so almost nothing is immune and a sunder charm is not the point. It is a caster: you need mana, Faster Cast Rate, and a mercenary to hold the line while you throw. The tree is expensive — Bone Prison and Bone Spirit sit at 24 and 30 behind four prerequisite points.",
        buildId: ""
      }
    ],
    focusTitle: "If you want to focus on summons",
    focusIntro: "Skeletons are not a spell you cast, they are an army you maintain. These are the things that actually decide whether the army works.",
    focus: [
      {
        head: "Two skills, twenty each",
        body: "Raise Skeleton and Skeleton Mastery are the build. Mastery is the multiplier — every point makes every skeleton hit harder and live longer. Raise Skeleton first, Mastery second, then come back for whatever you skipped."
      },
      {
        head: "The wall is the point",
        body: "A summoner does not tank. Stand behind the pack, let it take the hit, and re-raise from the back line. In a doorway, walk in first so the skeletons follow you through instead of spreading across the map."
      },
      {
        head: "Corpse Explosion is your damage, not your skeletons",
        body: "Skeletons make the first corpse; Corpse Explosion turns it into the fight. One point at level 6 is enough to start and it is the third skill you max, because it scales off monster life rather than your gear."
      },
      {
        head: "Amplify Damage is a multiplier you cast once",
        body: "It doubles the physical damage your skeletons and your Corpse Explosion do. One point, cast it on the pack, walk on. Decrepify at 24 is the boss answer: slower, weaker, and it cannot chase you."
      },
      {
        head: "The mercenary is a second summon",
        body: "Act 2 Nightmare Offensive hires a Might mercenary, and Might multiplies every skeleton's damage. Give him an Insight polearm the moment you can make one and your mana problems end; Treachery later keeps him alive in Hell."
      },
      {
        head: "Revive is a level-30 luxury with a cover charge",
        body: "Revive needs Raise Skeletal Mage and Iron Golem, and Iron Golem needs Blood Golem. That is four points you have not spent. Take it after the core is maxed — one point turns a pack of Hell Bovines into your front line for a minute."
      }
    ],
    levelIntro: "Quest points included you will have 110 by the end. This is the order a solo summoner spends them, and the branches that look tempting at the wrong time.",
    levels: [
      {
        band: "1–5",
        take: "Raise Skeleton every level. Nothing else is worth a point yet.",
        skip: "Teeth, Poison Dagger, Bone Armor, Dim Vision.",
        why: "Raise Skeleton is both your damage and your front line. The other level-1 skills buy you nothing this early."
      },
      {
        band: "6–11",
        take: "Skeleton Mastery 1, Amplify Damage 1, Teeth 1 then Corpse Explosion 1, Clay Golem 1. Everything else into Raise Skeleton.",
        skip: "Iron Maiden, Bone Wall, Raise Skeletal Mage, Weaken.",
        why: "Corpse Explosion sits behind Teeth and is the skill that turns one kill into a cleared room."
      },
      {
        band: "12–17",
        take: "Skeleton Mastery toward 20. Golem Mastery 1 only if your Clay Golem keeps dying.",
        skip: "Blood Golem, Bone Spear, Poison Explosion, Terror.",
        why: "Mastery multiplies the whole army. A second damage tree at this level just halves both."
      },
      {
        band: "18–23",
        take: "Finish Skeleton Mastery, then put everything into Corpse Explosion.",
        skip: "Life Tap, Confuse, Attract.",
        why: "Corpse Explosion's radius grows with points, and by now you kill with corpses rather than swords."
      },
      {
        band: "24–29",
        take: "Summon Resist 1, then Weaken 1 and Terror 1 to open Decrepify, then Decrepify 1.",
        skip: "Bone Prison, Fire Golem, Iron Golem until Revive matters.",
        why: "Elemental damage in Acts 4 and 5 deletes skeletons without Summon Resist, and Decrepify is the only boss answer this build has."
      },
      {
        band: "30+",
        take: "Revive 1 if you will pay for it, then Corpse Explosion and Amplify Damage to 20; spare points into Golem Mastery or Dim Vision.",
        skip: "Bone Spirit, Poison Nova — that is the other character.",
        why: "By now your damage is a corpse and a curse, not a skeleton's swing."
      }
    ],
    opening: [
      "Raise Skeleton (1)",
      "Skeleton Mastery (1)",
      "Raise Skeleton to 5",
      "Amplify Damage (1)",
      "Teeth (1 — only to open the next skill)",
      "Corpse Explosion (1)",
      "Clay Golem (1)",
      "Raise Skeleton to 20",
      "Skeleton Mastery to 20",
      "Corpse Explosion to 20"
    ],
    gearIntro: "Every item here is shoppable, drops from the Countess, or is two runes from a runeword you can make before Act 5. None of it requires a trade.",
    gear: [
      {
        slot: "Wand",
        find: "Any wand with +2 or +3 to Raise Skeleton. Akara and Charsi sell them from level 1 — shop them, do not gamble.",
        why: "+3 to Raise Skeleton at level 1 is worth more than anything you will find before Act 3."
      },
      {
        slot: "Necromancer head",
        find: "Any shrunken head with +skills or +Raise Skeleton, shopped the same way. Rhyme (Shael Eth) in a two-socket head comes later.",
        why: "Two skill sources before level 10 is a visibly larger army."
      },
      {
        slot: "Helm",
        find: "Lore (Ort Sol) in any two-socket helm.",
        why: "+1 to all skills and lightning resistance for two runes the Countess drops."
      },
      {
        slot: "Body armour",
        find: "Stealth (Tal Eth) first, then Smoke (Nef Lum) when Act 4 resistances start hurting.",
        why: "Stealth is 25% faster run and cast; Smoke is 50 to all resistances."
      },
      {
        slot: "Weapon, later",
        find: "Spirit (Tal Thul Ort Amn) in a four-socket Crystal Sword.",
        why: "The cheapest +2 skills in the game, with 25–35% Faster Cast Rate for Corpse Explosion."
      },
      {
        slot: "Amulet and rings",
        find: "Whatever carries +skills first, then resistances and life. A +3 summoning amulet can be shopped.",
        why: "Every +skill is a skeleton."
      },
      {
        slot: "Mercenary",
        find: "Act 2 Nightmare Offensive (Might). Insight (Ral Tir Tal Sol) in any polearm, then Treachery (Shael Thul Lem).",
        why: "Might multiplies the army and Insight ends your mana problem."
      },
      {
        slot: "Charms",
        find: "Summoning skillers, plus any resistance or life small charm you can carry.",
        why: "The only slot that keeps scaling after level 80."
      }
    ],
    avoid: [
      {
        name: "Death's Web, Enigma, Beast",
        why: "All three are real upgrades and none of them is a plan. A summoner in Stealth and Lore clears Hell."
      },
      {
        name: "Poison Dagger, Poison Explosion, Bone Spear, Bone Spirit",
        why: "Each one is a different character. Every point here is a point your skeletons do not have."
      },
      {
        name: "Iron Maiden",
        why: "It reflects damage back at monsters with ten times your life. Amplify Damage kills faster and does not require you to be hit."
      },
      {
        name: "Splitting the points",
        why: "The most common dead necromancer is ten in skeletons, ten in Bone Spear, and a character that does neither."
      }
    ],
    closing: "Take the summoner first even if you want the poisoner later — he is the character that finds the gear for the other one. The finished spread is on the build page, and the skill tree builder has all thirty skills with their real levels and prerequisites.",
    primaryBuild: "summoner"
  }
};

/* Base attributes and growth, from charstats.txt: level-1 life is hpadd + base vitality,
   level-1 mana is base energy. Per-level and per-point values are already divided by four. */
const CLASS_STATS = {
  Amazon: { str: 20, dex: 25, energy: 15, vit: 20, hpadd: 30, lifePerLevel: 2, manaPerLevel: 1.5, lifePerVit: 3, manaPerEnergy: 1.5 },
  Sorceress: { str: 10, dex: 25, energy: 35, vit: 10, hpadd: 30, lifePerLevel: 1, manaPerLevel: 2, lifePerVit: 2, manaPerEnergy: 2 },
  Necromancer: { str: 15, dex: 25, energy: 25, vit: 15, hpadd: 30, lifePerLevel: 1.5, manaPerLevel: 2, lifePerVit: 2, manaPerEnergy: 2 },
  Paladin: { str: 25, dex: 20, energy: 15, vit: 25, hpadd: 30, lifePerLevel: 2, manaPerLevel: 1.5, lifePerVit: 3, manaPerEnergy: 1.5 },
  Barbarian: { str: 30, dex: 20, energy: 10, vit: 25, hpadd: 30, lifePerLevel: 2, manaPerLevel: 1, lifePerVit: 4, manaPerEnergy: 1 },
  Druid: { str: 15, dex: 20, energy: 20, vit: 25, hpadd: 30, lifePerLevel: 1.5, manaPerLevel: 2, lifePerVit: 2, manaPerEnergy: 2 },
  Assassin: { str: 20, dex: 20, energy: 25, vit: 20, hpadd: 30, lifePerLevel: 2, manaPerLevel: 1.5, lifePerVit: 3, manaPerEnergy: 1.75 },
  Warlock: { str: 15, dex: 20, energy: 20, vit: 25, hpadd: 30, lifePerLevel: 2, manaPerLevel: 1.5, lifePerVit: 3, manaPerEnergy: 2 }
};
