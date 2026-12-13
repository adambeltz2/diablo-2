/* ============================================================
   THE HORADRIC CODEX — content layer
   A fan reference for Diablo II: Resurrected.
   ============================================================ */

/* The patch this site is checked against, and the day it shipped. The build
   writes both into every page footer, and fails when a guarded claim was last
   checked before this date, so a new patch cannot ship half-checked. */
const LIVE_PATCH = {
  version: "3.4",
  released: "2026-11-09",
  notes: "https://news.blizzard.com/en-us/article/24316567/diablo-ii-resurrected-ladder-season-16"
};

const BUILDS = [
  {
    id: "hammerdin",
    sunder: { charm: "Black Cleft", why: "Hammers deal magic damage, and Black Cleft is the only charm that breaks magic immunity." },
    updated: "2026-12-06",
    name: "Hammerdin",
    class: "Paladin",
    archetype: "Magic caster",
    damage: ["Magic"],
    power: 5,
    gearNeed: 2,
    onlineBy: 24,
    solo: { rating: 5, note: "The best solo all-rounder: two Spirit bases and a sunder charm, all findable offline." },
    farm: [
      { tier: "starter", area: "The Pit, Levels 1–2", why: "The classic starter farm, and the corridors keep the packs coming at you." },
      { tier: "mid", area: "River of Flame", why: "Good density on the way in, and open ground keeps the hammer spiral clear." },
      { tier: "endgame", area: "Chaos Sanctuary", why: "The seals come in packs, which is what a spiral of hammers wants." },
    ],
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
    levels: [
      { band: "1–11", skills: "One point each in Smite and Zeal and level with those; keep a few points in hand.", stats: "Every point into Vitality.", gear: "Any sword and shield you find; Lore (Ort Sol) when the runes come." },
      { band: "12–23", skills: "Blessed Hammer to 20 from 12, then Concentration.", stats: "Strength only for what you wear; the rest Vitality.", gear: "Spirit sword (Tal Thul Ort Amn) in a Crystal Sword; Stealth (Tal Eth)." },
      { band: "24–41", skills: "Concentration to 20, then Blessed Aim; one point each in Holy Shield and Redemption.", stats: "Strength toward 156 for a Monarch; Vitality takes the rest.", gear: "Spirit shield in a Monarch at 156 Strength; FCR rings toward 75%." },
      { band: "42–74", skills: "Vigor to 20, then spare points into Holy Shield.", stats: "Vitality only; no Dexterity, no Energy.", gear: "Heart of the Oak (Ko Vex Pul Thul); Skin of the Vipermagi; Harlequin Crest." },
      { band: "75–99", skills: "Everything left into Holy Shield.", stats: "Vitality; respec out of early Strength once your gear covers the Monarch.", gear: "The finished tier: Heart of the Oak, Spirit Monarch, Harlequin Crest, Arachnid Mesh." },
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
    sunder: { charm: "Cold Rupture", why: "Cold Mastery already cuts resistance, so the charm turns cold immunes into ordinary monsters." },
    updated: "2026-12-06",
    name: "Blizzard Sorceress",
    class: "Sorceress",
    archetype: "Cold caster",
    damage: ["Cold"],
    power: 5,
    gearNeed: 2,
    onlineBy: 24,
    solo: { rating: 5, note: "Solo from the first Countess run. Insight on a mercenary is the only thing you have to find." },
    farm: [
      { tier: "starter", area: "Mausoleum", why: "No cold immunes worth mentioning, so the first Hell farm does not stall." },
      { tier: "mid", area: "Ancient Tunnels", why: "No natural cold immunes here, and the rooms are wide enough to kite in." },
      { tier: "endgame", area: "Chaos Sanctuary", why: "One Blizzard covers a whole seal, and the seals keep coming." },
    ],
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
    levels: [
      { band: "1–11", skills: "Ice Bolt carries the early levels; hold a few points for Glacial Spike.", stats: "Every point into Vitality.", gear: "Stealth (Tal Eth) when the runes come; any FCR rings." },
      { band: "12–23", skills: "Ice Bolt and Glacial Spike take the points; one each in Static Field and Teleport when they open.", stats: "Strength only for gear; the rest Vitality.", gear: "Lore (Ort Sol) helm; Spirit sword plus any FCR shield." },
      { band: "24–41", skills: "Blizzard to 20 from 24, then Cold Mastery.", stats: "Strength toward 156; everything else Vitality.", gear: "Insight (Ral Tir Tal Sol) on the mercenary; FCR rings to 63%." },
      { band: "42–74", skills: "Cold Mastery to 20, then Ice Blast and Glacial Spike.", stats: "Strength to 156 for a Spirit Monarch, then Vitality.", gear: "Spirit Monarch; The Oculus or Heart of the Oak; Tal Rasha's three-piece." },
      { band: "75–99", skills: "Ice Blast and Ice Bolt finish the synergies; spare points into Warmth.", stats: "Vitality only; Energy only if you build around Energy Shield.", gear: "The finished tier: Heart of the Oak, Spirit Monarch, Nightwing's Veil, Tal Rasha's." },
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
    sunder: { charm: "Crack of the Heavens", why: "Nova is pure lightning, and the charm plus an Infinity mercenary removes the last lightning immunes." },
    updated: "2026-12-06",
    name: "Nova Sorceress",
    class: "Sorceress",
    archetype: "Lightning brawler",
    damage: ["Lightning"],
    power: 5,
    gearNeed: 5,
    onlineBy: 30,
    solo: { rating: 2, note: "A trade build in disguise. Without Crescent Moon and Infinity it is a lot of work for a solo run." },
    farm: [
      { tier: "starter", area: "Ruined Temple / Disused Fane", why: "Small, quick and good for lightning, which suits short close fights." },
      { tier: "mid", area: "Forgotten Temple / Reliquary", why: "Compact layouts keep the pack inside the nova instead of at its edge." },
      { tier: "endgame", area: "Worldstone Keep, Levels 1–3", why: "Dense and dangerous, and the tight rooms suit a build that fights close." },
    ],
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
    levels: [
      { band: "1–11", skills: "Frozen Armor for safety; hold the rest for Nova at 12.", stats: "Every point into Vitality.", gear: "Any +lightning skill gear; FCR rings toward 63%." },
      { band: "12–23", skills: "Nova from 12, then one each in Static Field, Teleport and Warmth.", stats: "Strength only for gear; the rest Vitality.", gear: "Spirit sword and any FCR shield; Insight on the mercenary." },
      { band: "24–41", skills: "Nova to 20, then Lightning Mastery to 20.", stats: "Strength toward 156, then start moving points into Energy.", gear: "Crescent Moon (Shael Um Tir) as soon as you can make it; Skin of the Vipermagi." },
      { band: "42–74", skills: "Telekinesis to 20, then Energy Shield.", stats: "Split Vitality and Energy; keep enough life for a mana burn.", gear: "Griffon's Eye; Arachnid Mesh; Spirit Monarch; Magefist." },
      { band: "75–99", skills: "Charged Bolt and Lightning take every point that is left.", stats: "Whatever Vitality and Energy split your gear leaves you.", gear: "The finished tier: Crescent Moon or Heart of the Oak, Griffon's Eye, Infinity on the mercenary." },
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
    sunder: { charm: "Bone Break", why: "Corpse Explosion is the one damage skill that is yours, and half of it is physical, so Bone Break lets it hurt a physical immune. The charm does nothing for the skeletons or the mercenary." },
    updated: "2026-12-12",
    name: "Summoner Necromancer",
    class: "Necromancer",
    archetype: "Army commander",
    damage: ["Physical", "Fire"],
    power: 4,
    gearNeed: 1,
    onlineBy: 1,
    solo: { rating: 5, note: "The classic solo start: it clears Hell with zero gear and never needs a party." },
    farm: [
      { tier: "starter", area: "The Pit, Levels 1–2", why: "The classic starter farm, and the army does not need gear to start it." },
      { tier: "mid", area: "Stony Tomb, Levels 1–2", why: "Wide open, so the skeletons surround a pack instead of queueing behind you." },
      { tier: "endgame", area: "Chaos Sanctuary", why: "The best all-round farm in the game, and the army takes the seals for you." },
    ],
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
    levels: [
      { band: "1–11", skills: "Raise Skeleton first; one each in Skeleton Mastery, Amplify Damage and Clay Golem.", stats: "Strength only for what you wear; the rest Vitality.", gear: "Any +skills wand and any shield; Lore (Ort Sol) when the runes come." },
      { band: "12–23", skills: "Raise Skeleton to 20, then Skeleton Mastery; one each in Summon Resist and Decrepify.", stats: "Strength only for gear; Vitality otherwise.", gear: "Spirit sword (Tal Thul Ort Amn); a +summoning amulet and rings." },
      { band: "24–41", skills: "Skeleton Mastery to 20, then Corpse Explosion; one point in Golem Mastery.", stats: "Keep Strength at gear level; Vitality every level.", gear: "Smoke (Nef Lum) once resistances hurt; a +skills wand." },
      { band: "42–74", skills: "Corpse Explosion to 20; one point in Revive.", stats: "Vitality only; no Dexterity, no Energy.", gear: "Arm of King Leoric; Homunculus or Spirit shield; Skin of the Vipermagi." },
      { band: "75–99", skills: "Spare points into Amplify Damage and Golem Mastery.", stats: "Vitality to the end.", gear: "The finished tier: Arm of King Leoric, Spirit Monarch, Harlequin Crest, Arachnid Mesh." },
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
    sunder: { charm: "Rotting Fissure", why: "Poison Nova is the build's whole damage type, so Rotting Fissure is the one that matters." },
    updated: "2026-12-06",
    name: "Poison Nova Necromancer",
    class: "Necromancer",
    archetype: "Poison caster",
    damage: ["Poison"],
    power: 4,
    gearNeed: 4,
    onlineBy: 30,
    solo: { rating: 3, note: "Solo-viable, but Death's Web is a long self-found hunt. Expect to farm it with a second character." },
    farm: [
      { tier: "starter", area: "Stony Tomb, Levels 1–2", why: "Wide open ground lets the cloud spread before the pack closes on you." },
      { tier: "mid", area: "Arachnid Lair", why: "Tight rooms keep the pack inside the cloud while it does its work." },
      { tier: "endgame", area: "Chaos Sanctuary", why: "Big packs walk into the cloud, and the damage keeps working as you move." },
    ],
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
    levels: [
      { band: "1–11", skills: "Poison Dagger carries you; one point in Clay Golem to stand behind.", stats: "Every point into Vitality.", gear: "Any +poison and bone wand and shield; Lore (Ort Sol)." },
      { band: "12–23", skills: "Poison Dagger takes the points; one each in Lower Resist and Corpse Explosion.", stats: "Strength only for gear; the rest Vitality.", gear: "A +skills amulet and rings; Insight on the mercenary for mana." },
      { band: "24–41", skills: "Poison Nova to 20 from 30, then Poison Explosion.", stats: "Strength for gear; Vitality for the rest.", gear: "Rotting Fissure sunder as soon as you can carry one." },
      { band: "42–74", skills: "Poison Explosion to 20, then Corpse Explosion to 20.", stats: "Vitality only; poison needs no Dexterity or Energy.", gear: "Trang-Oul's Avatar three-piece; Harlequin Crest; Bramble if the runes come." },
      { band: "75–99", skills: "Leftover points into Lower Resist and Summon Resist.", stats: "Vitality to the end; -% enemy poison resistance is the real stat.", gear: "The finished tier: Death's Web, Bramble, Trang-Oul's, poison and bone skillers." },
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
    sunder: { charm: "Bone Break", why: "Whirlwind deals only physical damage, so Bone Break and the mercenary carry every physical immune." },
    updated: "2026-12-06",
    name: "Whirlwind Barbarian",
    class: "Barbarian",
    archetype: "Melee blender",
    damage: ["Physical"],
    power: 4,
    gearNeed: 4,
    onlineBy: 30,
    solo: { rating: 3, note: "Grief is the build. Solo, expect a long stretch with Oath before it feels good." },
    farm: [
      { tier: "starter", area: "Stony Tomb, Levels 1–2", why: "Wide open, so a whirl between packs never ends against a wall." },
      { tier: "mid", area: "River of Flame", why: "Good density on the way in, with room to spin through the whole pack." },
      { tier: "endgame", area: "Chaos Sanctuary", why: "The seals give crowds to spin through, and the boss room is one more." },
    ],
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
    levels: [
      { band: "1–11", skills: "Bash and Double Swing carry you; spare points into Battle Orders when it opens.", stats: "Every point into Vitality.", gear: "Any high-damage two-hander; Lionheart (Hel Lum Fal) or Smoke (Nef Lum) later." },
      { band: "12–23", skills: "Battle Orders takes what you have; Whirlwind gets everything from 30.", stats: "Strength and Dexterity only for the weapon; Vitality otherwise.", gear: "Angelic ring and amulet for attack rating; leech wherever you find it." },
      { band: "24–41", skills: "Whirlwind to 20, then the mastery for your weapon.", stats: "Enough Strength and Dexterity for your gear; the rest Vitality.", gear: "Oath (Shael Pul Mal Lum) in an ethereal elite sword; Duress (Shael Um Thul)." },
      { band: "42–74", skills: "Mastery to 20, then Shout to 20.", stats: "Vitality every level; Dexterity only for the weapon.", gear: "Arreat's Face; String of Ears; Gore Rider; a Raven Frost." },
      { band: "75–99", skills: "Spare points into Find Item, Berserk and Natural Resistance.", stats: "Vitality; Strength comes from gear by now.", gear: "The finished tier: Grief (Eth Tir Lo Mal Ral) Phase Blade, Fortitude, Arreat's Face." },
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
    sunder: { charm: "Bone Break", why: "The physical half does the killing in Travincal; the magic half is the backup." },
    updated: "2026-12-06",
    name: "Travincal Gold Barb",
    class: "Barbarian",
    archetype: "Target farmer",
    damage: ["Physical", "Magic"],
    power: 4,
    gearNeed: 3,
    onlineBy: 30,
    solo: { rating: 4, note: "The best self-found income in the game once Grief exists; until then it is a slow Council killer." },
    farm: [
      { tier: "starter", area: "Sewers Levels 1–2", why: "A short walk from the Bazaar, so a short gold run still gets going." },
      { tier: "mid", area: "River of Flame", why: "Good density on the way in, and the walk back to town is short." },
      { tier: "endgame", area: "Chaos Sanctuary", why: "Packs, seals and a boss in one trip, which is what a gold run wants." },
    ],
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
    levels: [
      { band: "1–11", skills: "Find Item from the start; Bash carries the levels.", stats: "Every point into Vitality.", gear: "Any high-damage weapon and a shield; Smoke or Lionheart when you can make them." },
      { band: "12–23", skills: "Find Item takes the points; one in Battle Orders.", stats: "Strength and Dexterity for gear; Vitality otherwise.", gear: "Gold find rings and an amulet; Gheed's Fortune when one drops." },
      { band: "24–41", skills: "Berserk to 20 from 30, then Find Item to 20.", stats: "Strength and Dexterity for your gear, then Vitality.", gear: "Wealth (Lem Ko Tir); Goldwrap; Chance Guards." },
      { band: "42–74", skills: "Battle Orders to 20, then Shout with what is left.", stats: "Vitality; the shield and Battle Orders carry the rest.", gear: "Grief Phase Blade; Stormshield (Um); Dwarf Star rings." },
      { band: "75–99", skills: "Spare points into Shout and Iron Skin; one in Natural Resistance.", stats: "Vitality to the end; gold find beats life on the jewellery.", gear: "The finished tier: Grief, Stormshield, Wealth, Crown of Thieves." },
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
    sunder: { charm: "Crack of the Heavens", why: "Charged Strike and Lightning Fury are the clear; the physical jab is only a backup." },
    updated: "2026-12-06",
    name: "Lightning Javazon",
    class: "Amazon",
    archetype: "Lightning ranged",
    damage: ["Lightning", "Physical"],
    power: 5,
    gearNeed: 3,
    onlineBy: 30,
    solo: { rating: 4, note: "Titan's is target-farmable and Razortail is cheap; a strong solo pick from Nightmare onward." },
    farm: [
      { tier: "starter", area: "Ruined Temple / Disused Fane", why: "Small and quick, and lightning clears these rooms before anything closes." },
      { tier: "mid", area: "Forgotten Temple / Reliquary", why: "Compact layouts put the pack in the line the javelin wants." },
      { tier: "endgame", area: "Throne of Destruction", why: "Steady waves in one room, which suits a build that kills in lines." },
    ],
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
    levels: [
      { band: "1–11", skills: "Jab and Lightning Bolt carry you; hold the rest for Charged Strike.", stats: "Every point into Vitality.", gear: "Any javelin; Lore (Ort Sol) and a +javelin amulet when they come." },
      { band: "12–23", skills: "Charged Strike takes the points; Lightning Fury gets everything from 30.", stats: "Strength only for gear; the rest Vitality.", gear: "Titan's Revenge, exceptional is fine; Spirit shield or any +skills shield." },
      { band: "24–41", skills: "Lightning Fury to 20, then Charged Strike to 20.", stats: "Strength toward a Monarch; Dexterity only if you want max block.", gear: "Razortail as soon as you can wear it; Spirit shield." },
      { band: "42–74", skills: "Lightning Bolt and Power Strike to 20; one each in Pierce, Valkyrie and Decoy.", stats: "Strength to 156 for a Spirit Monarch, then Vitality.", gear: "Spirit Monarch; Thundergod's Vigor; +2 javelin gloves." },
      { band: "75–99", skills: "Spare points into Pierce, Dodge, Avoid and Evade.", stats: "Vitality; block only if your shield reaches it.", gear: "The finished tier: upgraded Titan's Revenge, Spirit Monarch, Razortail, Griffon's Eye." },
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
    sunder: { charm: "Bone Break", why: "Strafe and Multishot are physical damage, and a bow has no other way through a physical immune." },
    updated: "2026-12-06",
    name: "Physical Bowazon",
    class: "Amazon",
    archetype: "Physical ranged",
    damage: ["Physical"],
    power: 4,
    gearNeed: 5,
    onlineBy: 24,
    solo: { rating: 2, note: "Solo this because you love it. Faith is a huge self-found project and nothing else comes close." },
    farm: [
      { tier: "starter", area: "Underground Passage Level 2", why: "A short walk from Stony Field, so the run starts without a trek." },
      { tier: "mid", area: "Stony Tomb, Levels 1–2", why: "Wide open, so the pack cannot close the gap before the arrows land." },
      { tier: "endgame", area: "Chaos Sanctuary", why: "The seals walk at you from a distance, which is the fight the bow wants." },
    ],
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
    levels: [
      { band: "1–11", skills: "Multi Shot and one point in Critical Strike; do not spread them yet.", stats: "All Vitality; no stat buys bow damage this early.", gear: "Any bow you can equip; the base matters more than the mods." },
      { band: "12–23", skills: "Multi Shot to 20, then Strafe; Strafe is the single-target answer.", stats: "Dexterity for the bow you wear; the rest Vitality.", gear: "Still any bow; nothing in the starter tier is needed to level." },
      { band: "24–41", skills: "Strafe to 20, then Penetrate to 20 for attack rating.", stats: "Dexterity for an elite bow, Strength for armour, rest Vitality.", gear: "Any elite bow; Laying of Hands; Razortail." },
      { band: "42–74", skills: "Penetrate to 20, then Guided Arrow and the single points.", stats: "Only what your gear asks for, then Vitality.", gear: "Treachery (Shael Thul Lem) for 45% IAS; Harmony (Tir Ith Sol Ko); Duress." },
      { band: "75–99", skills: "Guided Arrow to 20; spare points into Pierce, Valkyrie and Decoy.", stats: "Vitality only.", gear: "The finished tier: a good elite bow, Treachery, Andariel's Visage, Laying of Hands." },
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
    sunder: { charm: "None", why: "No charm helps a trapper. Traps count as minions, so a lightning immune stays immune to your sentries. Lightning immunes fall to Death Sentry's corpse explosions, which are fire and physical, and to the mercenary." },
    updated: "2026-12-13",
    name: "Lightning Trapper",
    class: "Assassin",
    archetype: "Trap layer",
    damage: ["Lightning", "Fire"],
    damageFrom: "minions",
    power: 4,
    gearNeed: 2,
    onlineBy: 24,
    solo: { rating: 5, note: "Traps need no gear and no attack rating. The cheapest solo Hell clearer after the summoner." },
    farm: [
      { tier: "starter", area: "Ruined Temple / Disused Fane", why: "Small and quick, and the trap field covers the whole room." },
      { tier: "mid", area: "Forgotten Temple / Reliquary", why: "Compact layouts keep monsters walking through the traps." },
      { tier: "endgame", area: "Chaos Sanctuary", why: "Big packs walk into the traps, and the seals give you time to set them." },
    ],
    summary:
      "Five sentries doing your damage while you stand somewhere safe. Cheap, safe and quietly one of the best farmers in the game.",
    overview:
      "Lightning Sentry does the work, Death Sentry turns corpses into explosions, and Cloak of Shadows removes the danger from archers. You never have to aim. Traps count as minions, so lightning immunes are the one wall no charm removes. Death Sentry's corpse explosions are how the build gets past them.",
    skills: [
      { name: "Lightning Sentry", pts: "20", note: "Your damage. Five at a time." },
      { name: "Death Sentry", pts: "20", note: "Corpse explosions that chain." },
      { name: "Charged Bolt Sentry", pts: "20", note: "Synergy." },
      { name: "Shock Web", pts: "20", note: "Synergy." },
      { name: "Fire Blast", pts: "20", note: "Synergy and a fire option." },
      { name: "Cloak of Shadows", pts: "1+", note: "Blinds and lowers enemy defence." },
      { name: "Mind Blast / Fade / Shadow Master", pts: "1 each", note: "Crowd control and safety." }
    ],
    levels: [
      { band: "1–11", skills: "Fire Blast first; one point in Cloak of Shadows.", stats: "All Vitality until a claw asks for more.", gear: "Any claw or sword; Lore and Stealth are the first two runewords." },
      { band: "12–23", skills: "Charged Bolt Sentry, then Lightning Sentry as soon as it opens.", stats: "Dexterity and Strength for your claws; rest Vitality.", gear: "Lore, Stealth, and an Insight mercenary so mana is never the limit." },
      { band: "24–41", skills: "Lightning Sentry to 20 from 30, then Death Sentry.", stats: "Only the stats your claws need; rest Vitality.", gear: "Spirit sword and a +traps shield, or any +trap claws." },
      { band: "42–74", skills: "Death Sentry to 20, then Charged Bolt Sentry and Shock Web for the synergy.", stats: "Vitality only.", gear: "Dual +trap claws or Spirit sword and shield; Treachery; Harlequin Crest." },
      { band: "75–99", skills: "Shock Web and Fire Blast finish; one each in Mind Blast, Fade and Shadow Master.", stats: "Vitality only.", gear: "The finished tier: dual +trap claws, Treachery, Harlequin Crest, Arachnid Mesh." },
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
        "+traps skillers and a +traps amulet"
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
    tips: ["A sunder charm does nothing for traps: they are minions, and the charm only works on your own skills. Plan for lightning immunes with Death Sentry and the mercenary instead.", "Death Sentry's corpse explosion also clears corpses the enemy could use."]
  },
  {
    id: "mosaic",
    sunder: { charm: "Cold Rupture", why: "The build already deals fire, cold and lightning, so one charm covers the last immune pack." },
    updated: "2026-12-11",
    name: "Mosaic Assassin",
    class: "Assassin",
    archetype: "Elemental melee",
    damage: ["Fire", "Cold", "Lightning"],
    power: 5,
    gearNeed: 4,
    onlineBy: 53,
    solo: { rating: 3, note: "Two Mosaics means Mal, Gul and Amn without trade — a real project, but it pays off enormously." },
    farm: [
      { tier: "starter", area: "Ancient Tunnels", why: "No natural cold immunes, and the charges cycle through every element anyway." },
      { tier: "mid", area: "Arachnid Lair", why: "Tight rooms keep the pack inside the charge cycle." },
      { tier: "endgame", area: "Throne of Destruction", why: "Steady waves, and the charges carry from one wave into the next." },
    ],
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
    levels: [
      { band: "1–11", skills: "Claw Mastery and Fists of Fire, with one point in Dragon Claw.", stats: "All Vitality; an elite claw will ask for Dexterity later.", gear: "Any claws with +martial arts mods; the Mosaic runes come much later." },
      { band: "12–23", skills: "Fists of Fire to 20, then Claws of Thunder.", stats: "Dexterity and Strength for your claws; rest Vitality.", gear: "Two +martial arts claws; Laying of Hands; Treachery for IAS." },
      { band: "24–41", skills: "Claws of Thunder to 20, then Phoenix Strike.", stats: "Only what the claw base needs; rest Vitality.", gear: "Keep the same claws and save Mal, Gul and Amn for the first Mosaic." },
      { band: "42–74", skills: "Phoenix Strike to 20, then Blades of Ice; one each in Burst of Speed and Shadow Master.", stats: "Check the elite base requirements, then Vitality.", gear: "Two Mosaic claws in any bases; Treachery; Laying of Hands." },
      { band: "75–99", skills: "Blades of Ice to 20; nothing else is left in the plan.", stats: "Vitality only.", gear: "The finished tier: Mosaic in Suwayyah bases, Enigma, Harlequin Crest, Gore Rider." },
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
    tips: ["Mosaic is made in non-ladder and offline play, not on ladder — check your mode before you spend the runes.", "Staffmods like +Phoenix Strike on the base are worth hunting."]
  },
  {
    id: "fury-druid",
    sunder: { charm: "Bone Break", why: "Fury is physical damage, so the charm is what lets the wolf hurt a physical immune." },
    updated: "2026-12-06",
    name: "Fury Druid",
    class: "Druid",
    archetype: "Werewolf melee",
    damage: ["Physical"],
    power: 4,
    gearNeed: 4,
    onlineBy: 30,
    solo: { rating: 3, note: "Needs a real weapon. Solo, Oath in an ethereal base will carry you a long way." },
    farm: [
      { tier: "starter", area: "The Pit, Levels 1–2", why: "The classic starter farm, and the passages do not pin a melee build." },
      { tier: "mid", area: "Stony Tomb, Levels 1–2", why: "Wide open, so the shifted form cannot be surrounded in a corner." },
      { tier: "endgame", area: "Chaos Sanctuary", why: "The best all-round farm in the game, and the seals come to you." },
    ],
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
    levels: [
      { band: "1–11", skills: "Werewolf first, then Lycanthropy; you need the form before Fury.", stats: "All Vitality; the form gives you the damage.", gear: "Any fast weapon, plus life leech rings to keep you alive." },
      { band: "12–23", skills: "Lycanthropy to 20, with one point in Feral Rage.", stats: "Strength and Dexterity for your weapon; rest Vitality.", gear: "The fastest weapon you have; the leech rings still carry you." },
      { band: "24–41", skills: "Fury to 20, then Oak Sage.", stats: "Gear requirements only, then Vitality.", gear: "Lionheart or Smoke; any fast elite weapon; Jalal's Mane when it drops." },
      { band: "42–74", skills: "Oak Sage to 20, with one point in Heart of Wolverine.", stats: "Vitality only.", gear: "Oath or a good elite rare; Duress; String of Ears; Gore Rider." },
      { band: "75–99", skills: "Nothing large is left; spare points go into Feral Rage.", stats: "Vitality only.", gear: "The finished tier: Oath or a good elite rare, Duress, Jalal's Mane, Gore Rider." },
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
    sunder: { charm: "Bone Break", why: "Tornado deals physical damage and is the main skill, so the charm goes on that half; Hurricane handles the rest." },
    updated: "2026-12-06",
    name: "Wind Druid",
    class: "Druid",
    archetype: "Elemental caster",
    damage: ["Physical", "Cold"],
    power: 4,
    gearNeed: 3,
    onlineBy: 24,
    solo: { rating: 4, note: "HOTO and Spirit are both craftable solo, and Tornado needs no sunder to work." },
    farm: [
      { tier: "starter", area: "Mausoleum", why: "No cold immunes worth mentioning, so the first farm does not stall." },
      { tier: "mid", area: "Ancient Tunnels", why: "No natural cold immunes here, and the rooms are open enough to move in." },
      { tier: "endgame", area: "Chaos Sanctuary", why: "The best all-round farm in the game, and the tornadoes cover a seal." },
    ],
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
    levels: [
      { band: "1–11", skills: "Cyclone Armor first, because it is the safety net; then Twister.", stats: "All Vitality; Strength can wait for the shield.", gear: "Spirit sword as soon as the runes are there, after Lore and Stealth." },
      { band: "12–23", skills: "Twister to 20, then Tornado as soon as it opens.", stats: "Strength only for what you wear; rest Vitality.", gear: "Lore, Stealth, Spirit sword, and an Insight mercenary." },
      { band: "24–41", skills: "Tornado to 20, then Hurricane to 20.", stats: "Push Strength toward 156 for a Monarch; rest Vitality.", gear: "Spirit sword and Spirit shield, plus a +elemental skills amulet." },
      { band: "42–74", skills: "Hurricane to 20, then Cyclone Armor to 20.", stats: "156 Strength for the Monarch, then Vitality only.", gear: "Heart of the Oak; Spirit Monarch; Skin of the Vipermagi." },
      { band: "75–99", skills: "One point each in Oak Sage and Summon Grizzly; the rest into Cyclone Armor.", stats: "Vitality only.", gear: "The finished tier: Heart of the Oak, Spirit Monarch, Enigma, Harlequin Crest." },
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
    sunder: { charm: "Bone Break", why: "Smite is pure physical damage, so Bone Break is what lets it hurt the physical immunes of Hell." },
    updated: "2026-12-07",
    name: "Smiter",
    class: "Paladin",
    archetype: "Boss killer",
    damage: ["Physical"],
    power: 3,
    gearNeed: 3,
    onlineBy: 30,
    solo: { rating: 4, note: "Black in a club is a solo Uber starter; Grief later. Slow at everything else." },
    farm: [
      { tier: "starter", area: "The Pit, Levels 1–2", why: "The classic starter farm, and the fight starts as soon as you walk in." },
      { tier: "mid", area: "River of Flame", why: "Good density on the way in, with room to pick the fight." },
      { tier: "endgame", area: "Throne of Destruction", why: "One boss after another, which is what a smiter is built for." },
    ],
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
    levels: [
      { band: "1–11", skills: "Smite first, then Holy Shield; the shield is your damage.", stats: "All Vitality; Strength waits for a real shield.", gear: "Any shield with resistances, plus resistance rings and amulet." },
      { band: "12–23", skills: "Holy Shield to 20, with one point each in Zeal, Charge and Salvation.", stats: "Strength for your shield, Dexterity for block, rest Vitality.", gear: "Black (Thul Io Nef) in a club; Smoke; Lore; a resist shield." },
      { band: "24–41", skills: "Fanaticism to 20, then Smite to 20.", stats: "Dexterity to 75% block with Holy Shield, rest Vitality.", gear: "Any exceptional paladin shield with resists; Black in a club." },
      { band: "42–74", skills: "Smite to 20, then Defiance with whatever is left.", stats: "Keep block at 75% as you level, then Vitality.", gear: "Grief Phase Blade; Herald of Zakarum or Spirit; Guillaume's Face; Dracul's Grasp." },
      { band: "75–99", skills: "Defiance takes the rest; nothing else is needed.", stats: "Vitality only; re-check block after each level.", gear: "The finished tier: Grief, Herald of Zakarum, Guillaume's Face, Dracul's Grasp." },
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
  },
  {
    id: "demon-binder",
    sunder: { charm: "Bone Break", why: "Physical is the type the demons deal, so the charm does nothing for them or for the mercenary. Carry it once you cast physical damage yourself; until then a physical immune is the mercenary's job." },
    updated: "2026-12-12",
    name: "Demon Binder Warlock",
    class: "Warlock",
    archetype: "Summoner",
    damage: ["Physical"],
    power: 4,
    gearNeed: 2,
    onlineBy: 24,
    solo: { rating: 4, note: "Three summons by level 18 and no weapon needed; the cheapest way to play the class solo." },
    farm: [
      { tier: "starter", area: "Stony Tomb, Levels 1–2", why: "Wide open, so the pets and their targets both have room." },
      { tier: "mid", area: "Arachnid Lair", why: "Tight rooms keep the pack in front of the pets and not behind you." },
      { tier: "endgame", area: "Chaos Sanctuary", why: "The best all-round farm in the game, and the pets take the seal bosses." },
    ],
    summary:
      "A goatman, a tainted and a defiler do the fighting while you mark the pack and pay the upkeep out of your own life.",
    overview:
      "The demon tree is a ladder, not a menu: goatman at 1, tainted at 12, defiler at 18, and Bind Demon at 30 turns the toughest monster in the room into the fourth. Demonic Mastery and Blood Oath multiply everything you have standing, Death Mark makes a target worth hitting, and Blood Boil and Engorge turn a marked kill into sustain. Nothing in the tree scales off your weapon, which is why this is the Warlock build to take into a fresh ladder.",
    skills: [
      { name: "Summon Goatman", pts: "20", note: "Your first summon and your main damage — every point is another body's worth of damage." },
      { name: "Demonic Mastery", pts: "20", note: "The multiplier on every summon. Take it before a second goatman, every time." },
      { name: "Death Mark", pts: "20", note: "Marks what the demons should be hitting; Blood Boil and Engorge both pay off on a marked target." },
      { name: "Blood Oath", pts: "20", note: "The second multiplier, paid for out of your life. Watch the red globe." },
      { name: "Summon Tainted", pts: "10", note: "The second body at 12; ten points is enough once the masteries are up." },
      { name: "Blood Boil", pts: "5", note: "The first damage spike you control — spend it on marked targets, not trash." },
      { name: "Summon Defiler", pts: "1", note: "Completes the three-summon core and is the door to Bind Demon." },
      { name: "Engorge", pts: "1", note: "Sustain in a doorway, where the pack has to come to you." },
      { name: "Bind Demon", pts: "1", note: "The payoff: charm the toughest monster in the room and let it tank for the three you already have." },
      { name: "Consume", pts: "1", note: "Pays back the life you spent keeping the others alive." }
    ],
    levels: [
      { band: "1–11", skills: "Summon Goatman first; Demonic Mastery takes points as soon as it is open.", stats: "All Vitality; nothing in the tree scales off your weapon.", gear: "Any weapon with +skills and a grimoire; Lore and Stealth." },
      { band: "12–23", skills: "Summon Tainted at 12, then Demonic Mastery to 20 and Summon Defiler at 18.", stats: "Strength and Dexterity for your gear; rest Vitality.", gear: "Lore, Stealth, a grimoire, Ancient's Pledge if you have no tome." },
      { band: "24–41", skills: "Death Mark to 20, Bind Demon at 30, then Blood Oath.", stats: "Gear requirements only, then Vitality.", gear: "An Insight mercenary; a +skills amulet; resistance rings." },
      { band: "42–74", skills: "Blood Oath to 20, Summon Tainted to 10, Blood Boil to 5.", stats: "Vitality only; Blood Oath spends your life.", gear: "Spirit sword and a grimoire with +skills; Smoke for Hell." },
      { band: "75–99", skills: "The last points go to Engorge, Consume and the rest of Blood Boil.", stats: "Vitality only.", gear: "The finished tier: Heart of the Oak, a Blasphemous Grimoire, Harlequin Crest, Mara's Kaleidoscope." },
    ],
    gear: {
      starter: [
        "Any weapon with +skills — the demons do the damage, not the weapon",
        "A grimoire in the off-hand — the class's own item; it rolls up to three staff mods of +1–3 to single Warlock skills",
        "Ancient's Pledge (Ral Ort Tal) in a shield if you have no tome yet",
        "Lore (Ort Sol) in a 2-socket helm",
        "Stealth (Tal Eth) for movement and cast rate",
        "Act 2 Nightmare Defensive mercenary with Insight (Ral Tir Tal Sol)"
      ],
      mid: [
        "Spirit (Tal Thul Ort Amn) sword, and a Spirit shield if your gear reaches a Monarch",
        "A grimoire with +skills staff mods beats a plain shield until Spirit's +2 is online",
        "Smoke (Nef Lum) once Hell resistances start hurting",
        "A +skills amulet and resistance rings",
        "Treachery (Shael Thul Lem) on the mercenary"
      ],
      endgame: [
        "Heart of the Oak (Ko Vex Pul Thul)",
        "A Blasphemous Grimoire with Warlock staff mods, or Spirit Monarch with 35% FCR if you want the block",
        "Harlequin Crest, Arachnid Mesh, Mara's Kaleidoscope",
        "Two Stone of Jordan",
        "Call to Arms (Amn Ral Mal Ist Ohm) on swap",
        "Black Cleft or Rotting Fissure sunder if you move points into chaos",
        "Any +skills grand charms you find"
      ]
    },
    stats: {
      plan: "Enough Strength and Dexterity for your gear, everything else into Vitality.",
      note: "Energy is a trap: the summon tree is cheap to cast, and Blood Oath's cost is paid in life, not mana."
    },
    breakpoints: [
      { label: "FCR", value: "75% for 10 frames, 125% for 9 — the Warlock casts on the Necromancer's frames" },
      { label: "FHR", value: "39% for 8 frames is the cheap step; 86% takes you to 6" },
      { label: "Resistances", value: "75% all in Hell, overstacked for Conviction" },
      { label: "Skill budget", value: "99 of 110 points — the rest into Blood Boil" }
    ],
    playstyle: [
      "Summon all three before you leave town and re-summon after every death; the pack is the build.",
      "Mark the pack first, then let the demons work — an unmarked fight is half your damage.",
      "Stand behind the goats, not in front: you have a Barbarian's life and none of his mitigation.",
      "Bind Demon on the monster you least want to fight, then pull the rest into it.",
      "Keep an eye on the red globe while Blood Oath is up; Consume is the refund."
    ],
    pros: [
      "No weapon needed, so the cheapest Warlock start",
      "Three bodies means you are rarely the one taking hits",
      "Self-contained tree: no points outside it are required"
    ],
    cons: ["Damage is spread across pets, so it ramps slowly", "Upkeep is paid in life", "Cast rate only speeds up your marks and re-summons, never the demons' attacks"],
    tips: [
      "Bind Demon is a charm, not a kill: pick the monster you would least like to fight.",
      "There is no settled Warlock meta yet — this is the shape that works with no gear, and the one to experiment from."
    ]
  },
  {
    id: "eldritch-blade",
    sunder: { charm: "Bone Break", why: "The weapon hits for physical damage, and the magic half already passes most immunes." },
    updated: "2026-12-09",
    name: "Eldritch Blade Warlock",
    class: "Warlock",
    archetype: "Melee caster",
    damage: ["Physical", "Magic"],
    power: 4,
    gearNeed: 3,
    onlineBy: 30,
    solo: { rating: 3, note: "Wants a real weapon and the ward kept up; the harder of the two Warlock builds to run solo." },
    farm: [
      { tier: "starter", area: "Underground Passage Level 2", why: "A short walk from Stony Field, so a melee build starts close to the fight." },
      { tier: "mid", area: "Forgotten Temple / Reliquary", why: "Compact layouts keep the fight in reach of the cleave." },
      { tier: "endgame", area: "Chaos Sanctuary", why: "The seals ask for a build that can hold a doorway, and this one can." },
    ],
    summary:
      "Cleave and Echoing Strike in melee, Psychic Ward to survive the gap, and Blade Warp to leave when the ward is not enough.",
    overview:
      "The Eldritch tree is the Warlock's melee tree: Cleave at 6, Echoing Strike at 12, Psychic Ward at 18 and Eldritch Blast at 24, with Mirrored Blades at 30 as the payoff. It plays like a melee character with a caster's life pool — the ward is your armour and Blade Warp is your escape, and both belong in the rotation rather than on the utility bar. It wants a fast weapon, and it is the Warlock build that scales with gear.",
    skills: [
      { name: "Cleave", pts: "20", note: "Your filler and your area — everything in front of you." },
      { name: "Echoing Strike", pts: "20", note: "Single target. The echo is why you do not need a second attack skill." },
      { name: "Psychic Ward", pts: "20", note: "Your armour. Refresh it before a pack, not after." },
      { name: "Eldritch Blast", pts: "20", note: "The ranged answer for anything you do not want to walk into." },
      { name: "Mirrored Blades", pts: "20", note: "The level-30 payoff: both blades hit." },
      { name: "Blade Warp", pts: "1", note: "The escape. One point is a reposition; twenty is a crutch." },
      { name: "Hex: Bane", pts: "1", note: "Opens the hex line and softens a pack before you commit." },
      { name: "Hex: Siphon", pts: "1", note: "Sustain between potions." }
    ],
    levels: [
      { band: "1–11", skills: "Cleave takes every point; one in Blade Warp when it opens.", stats: "All Vitality; melee life comes first.", gear: "The fastest one-hander you can equip, a Lore helm, leech rings." },
      { band: "12–23", skills: "Cleave to 20, then Echoing Strike.", stats: "Strength and Dexterity for your weapon; rest Vitality.", gear: "Stealth, Lore, Ancient's Pledge or a grimoire with +Warlock skills." },
      { band: "24–41", skills: "Echoing Strike to 20, then Psychic Ward.", stats: "Gear requirements only, then Vitality.", gear: "Ancient's Pledge with resists, plus a ring with leech and resistances." },
      { band: "42–74", skills: "Psychic Ward to 20, then Eldritch Blast.", stats: "Vitality only; Energy is a trap in melee.", gear: "Spirit sword or an elite fast base; Smoke or Treachery; Raven Frost." },
      { band: "75–99", skills: "Eldritch Blast and Mirrored Blades to 20; one each in Hex: Bane and Hex: Siphon.", stats: "Vitality only.", gear: "The finished tier: Grief in a Phase Blade, Fortitude, Dracul's Grasp, Highlord's Wrath." },
    ],
    gear: {
      starter: [
        "The fastest one-hander you can equip — base speed before damage",
        "Ancient's Pledge (Ral Ort Tal) in any shield, or a grimoire with +Warlock skills if you would rather have skills than block",
        "Lore (Ort Sol) in a 2-socket helm",
        "Stealth (Tal Eth) for movement",
        "Any ring with life leech and resistances"
      ],
      mid: [
        "Spirit (Tal Thul Ort Amn) sword for the +skills, or an elite fast base",
        "A grimoire with +skills staff mods if you are not leaning on shield block",
        "Smoke (Nef Lum) or Treachery (Shael Thul Lem)",
        "Raven Frost and Gore Rider",
        "Laying of Hands or Bloodfist"
      ],
      endgame: [
        "Grief (Eth Tir Lo Mal Ral) in a Phase Blade — the Warlock can hold a sword, and a Phase Blade never needs a repair",
        "Fortitude (El Sol Dol Lo)",
        "Chains of Honor (Dol Um Ber Ist)",
        "Andariel's Visage or Harlequin Crest",
        "Dracul's Grasp, Gore Rider, Highlord's Wrath",
        "Call to Arms (Amn Ral Mal Ist Ohm) on swap",
        "Bone Break sunder for physical immunes"
      ]
    },
    stats: {
      plan: "Enough Strength and Dexterity for the weapon and shield, rest Vitality.",
      note: "The ward scales with points, not attributes. Every point in Energy is a point of life you will spend in melee."
    },
    breakpoints: [
      { label: "Attack speed", value: "Weapon base first, then off-weapon IAS — the dagger decides your frames" },
      { label: "FCR", value: "75% for 10 frames, 125% for 9 — worth it only if you re-ward and hex between swings" },
      { label: "FHR", value: "39% for 8 frames; 86% takes you to 6, which is out of stun-lock inside a pack" },
      { label: "Block", value: "75% only with a shield — a grimoire blocks a few percent at best" }
    ],
    playstyle: [
      "Ward first, then Cleave — the ward is the only armour the class has.",
      "Echoing Strike on the target in front of you, Cleave when they surround you.",
      "Blade Warp out of the middle of a pack, never into it: it is a reset, not an engage.",
      "Hex the pack before you commit; a softened pack is a shorter fight."
    ],
    pros: ["Real single-target damage", "Scales with a good weapon", "Blade Warp is an escape most melee builds do not get"],
    cons: ["Fragile with the ward down", "Wants a weapon the demon build does not", "Your weapon base sets your attack frames — check the table before you buy IAS jewels"],
    tips: [
      "Refresh Psychic Ward between packs; it is cheap, and it is the difference between a fight and a corpse run.",
      "If you cannot keep the ward up, the Demon Binder is the better solo character."
    ]
  },
  {
    id: "chaos-warlock",
    sunder: { charm: "Flame Rift", why: "Apocalypse and Flame Wave carry the clear, so fire immunes are what stop it; the miasma line is the backup." },
    updated: "2026-12-09",
    name: "Chaos Warlock",
    class: "Warlock",
    archetype: "Area caster",
    damage: ["Fire", "Poison"],
    power: 4,
    gearNeed: 3,
    onlineBy: 30,
    solo: { rating: 3, note: "Clears a packed room from behind three sigils, but it wants cast rate and resistances before Hell and the payoff is at level 30." },
    farm: [
      { tier: "starter", area: "Stony Tomb, Levels 1–2", why: "Wide open, so the fire and the rot cover the whole pack." },
      { tier: "mid", area: "River of Flame", why: "Good density on the way in, and the floor spells suit a chokepoint." },
      { tier: "endgame", area: "Chaos Sanctuary", why: "The seals are prepared rooms, which is what this build does best." },
    ],
    summary:
      "Ring of Fire and Flame Wave cover the floor, Miasma Chain rots what survives, and Apocalypse at 30 turns a prepared room into corpses.",
    overview:
      "The chaos tree is the Warlock's caster tree and the one that plays least like the other two: no pets to body-block for you, no ward to eat the first hit, just ground effects with a wind-up that you place ahead of the pack. Ring of Fire at 6 and Flame Wave at 18 are the fire line, Miasma Bolt at 1 and Miasma Chain at 12 are the poison line, and the three sigils layer a slow and a damage patch under both. Apocalypse at 30 is the reason to play it — it wants Flame Wave and Sigil: Death, and it converts a room you have already prepared into corpses. It comes online later than the other two Warlocks and it is the one that rewards positioning.",
    skills: [
      { name: "Apocalypse", pts: "20", note: "The level-30 payoff. Place it on a pack already standing in your sigils, never on a fresh room." },
      { name: "Flame Wave", pts: "20", note: "Your clear: a wide line of fire, and an Apocalypse synergy." },
      { name: "Ring of Fire", pts: "20", note: "Cheap fire around you, and the Flame Wave synergy." },
      { name: "Miasma Chain", pts: "20", note: "Poison that spreads between packed monsters — the answer to fire immunes." },
      { name: "Miasma Bolt", pts: "20", note: "Single target and the door to the chain; also what you cast while everything else is on cooldown." },
      { name: "Enhanced Entropy", pts: "7", note: "Every spare point multiplies the poison line, which is the half of your damage a fire immune cannot stop." },
      { name: "Sigil: Lethargy", pts: "1", note: "Slows the pack inside your ground effects instead of letting it walk out of them." },
      { name: "Sigil: Rancor", pts: "1", note: "The prerequisite for Sigil: Death, and a cheap second layer in a doorway." },
      { name: "Sigil: Death", pts: "1", note: "One point for the prerequisite; Apocalypse is where the damage goes." }
    ],
    levels: [
      { band: "1–11", skills: "Miasma Bolt takes the first points; one point in Ring of Fire.", stats: "Strength only for what you wear, then Vitality every level.", gear: "Any wand or sword with +skills, a grimoire, Lore, Stealth." },
      { band: "12–23", skills: "Miasma Chain from 12, Flame Wave from 18; Ring of Fire keeps taking points.", stats: "Strength only for gear, Vitality every level; base Energy.", gear: "Faster cast rate rings, a resistance amulet, Lore, Stealth." },
      { band: "24–41", skills: "Apocalypse when it opens, straight to 20; one point in Sigil: Death.", stats: "Strength toward a Monarch if you run Spirit, rest Vitality.", gear: "Spirit sword, a grimoire with +skills, Skin of the Vipermagi, Smoke." },
      { band: "42–74", skills: "Flame Wave and Ring of Fire to 20, then Miasma Chain and Miasma Bolt.", stats: "All Vitality from here; Strength only for the Spirit Monarch.", gear: "Spirit Monarch; Magefist; an FCR ring; Smoke until resistances are covered." },
      { band: "75–99", skills: "Enhanced Entropy takes the last points; nothing else needs them.", stats: "All Vitality.", gear: "The finished tier: Heart of the Oak, a Blasphemous Grimoire, Harlequin Crest, Flame Rift sunder." },
    ],
    gear: {
      starter: [
        "Any wand, dagger or one-handed sword with +skills — the spells do the damage, not the weapon",
        "A grimoire in the off-hand; it is the class's own item, with up to three staff mods of +1–3 to single Warlock skills",
        "Lore (Ort Sol) in a 2-socket helm",
        "Stealth (Tal Eth) for the cast rate and the movement",
        "Faster Cast Rate rings and a resistance amulet"
      ],
      mid: [
        "Spirit (Tal Thul Ort Amn) sword for the +2 skills, or a Wizardspike if one drops — 50% cast rate on its own",
        "A grimoire with +skills staff mods, or Spirit (Tal Thul Ort Amn) in a Monarch once the Strength is there",
        "Skin of the Vipermagi for the cast rate and the resistances",
        "Magefist and one 10% Faster Cast Rate ring",
        "Smoke (Nef Lum) until the Hell resistance penalty is covered"
      ],
      endgame: [
        "Heart of the Oak (Ko Vex Pul Thul)",
        "A Blasphemous Grimoire with Warlock staff mods",
        "Chains of Honor (Dol Um Ber Ist), or keep Skin of the Vipermagi if you would rather have the cast rate",
        "Harlequin Crest, Arachnid Mesh, Mara's Kaleidoscope",
        "Two Stone of Jordan",
        "Flame Rift sunder for the fire immunes, Rotting Fissure if you lean on the miasma line",
        "Call to Arms (Amn Ral Mal Ist Ohm) on swap"
      ]
    },
    stats: {
      plan: "Enough Strength for a Monarch if you run Spirit, everything else into Vitality.",
      note: "Energy is the same trap it is on the other two Warlocks: Insight on the mercenary pays for the spells, and the points are worth more as life."
    },
    breakpoints: [
      { label: "FCR", value: "75% for 10 frames, 125% for 9 — the Warlock casts on the Necromancer's frames, and this build feels every one" },
      { label: "FHR", value: "39% for 8 frames; 86% takes you to 6, which is what keeps a cast from being cancelled in a pack" },
      { label: "Resistances", value: "75% all in Hell — you have no ward and no pet soaking hits for you" },
      { label: "Skill budget", value: "110 of 110 points — the tree is tight enough that nothing is spare" }
    ],
    playstyle: [
      "Lead with Sigil: Lethargy where the pack will walk, then Ring of Fire and Flame Wave onto it.",
      "Miasma Chain the fire immunes instead of waiting them out; the poison line is why the build has two elements.",
      "Apocalypse is a finisher, not an opener: cast it on a pack that is already slowed and already burning.",
      "Never stand still to finish a cast — the Warlock has no instant spell, so every cast is a commitment.",
      "Keep the sigils in front of you, not under you; they are ground effects and they do not care who stands in them."
    ],
    pros: [
      "Two damage types, so no single immunity wall stops it",
      "Clears a packed room faster than either other Warlock build",
      "The ground effects do the work, so gear is cast rate and skills rather than a weapon"
    ],
    cons: [
      "Comes online at 30, later than the demon binder",
      "No pets and no ward, so a bad position is a corpse run",
      "Everything has a wind-up — nothing in the tree is instant"
    ],
    tips: [
      "Cast rate is the build: at 125% three spells fit in the window that used to hold two.",
      "If the room will not hold still, the Demon Binder is the better Warlock for it.",
      "There is no settled Warlock meta yet — this is the chaos shape, and the sigil placement is the part worth experimenting with."
    ]
  },
{
    id: "magezon",
    sunder: { charm: "Cold Rupture", why: "Freezing Arrow is the whole clear and it deals cold damage, so cold immunes are the only wall the build has." },
    updated: "2026-12-09",
    name: "Freezing Arrow Magezon",
    class: "Amazon",
    archetype: "Cold ranged",
    damage: ["Cold"],
    power: 3,
    gearNeed: 4,
    onlineBy: 30,
    solo: { rating: 3, note: "The safest bow build a solo player can run: everything is frozen, and the gear it wants is farmable offline." },
    farm: [
      { tier: "starter", area: "Mausoleum", why: "No cold immunes worth mentioning, so the freeze never meets a wall." },
      { tier: "mid", area: "Ancient Tunnels", why: "No natural cold immunes here, and nothing reaches you while it is frozen." },
      { tier: "endgame", area: "Chaos Sanctuary", why: "Big packs freeze where they stand, and the splash does the rest." },
    ],
    summary:
      "Freezing Arrow freezes the pack in place and the splash does the killing, so nothing ever reaches you.",
    overview:
      "Freezing Arrow is a cold arrow with a splash: the arrow itself and everything near it take cold damage, and anything that survives is frozen for a moment. Cold Arrow behind it adds damage per point, and Pierce turns one arrow into a line of frozen monsters. The build is slow against bosses and cheap to equip — a Harmony bow and a Razortail carry it into Hell — and a Cold Rupture sunder is what makes cold-immune packs a speed bump instead of a wall.",
    skills: [
      { name: "Freezing Arrow", pts: "20", note: "Your damage. The splash is the AoE; aim at the middle of the pack, not the front." },
      { name: "Cold Arrow", pts: "20", note: "Synergy — cold damage per point on both the arrow and the splash." },
      { name: "Ice Arrow", pts: "1", note: "Prerequisite for Freezing Arrow, and a single-target freeze when you want one." },
      { name: "Multiple Shot", pts: "1", note: "Cheap physical clear while you level, before Freezing Arrow comes online." },
      { name: "Guided Arrow", pts: "1", note: "Boss damage on a single target, and it cannot miss." },
      { name: "Pierce", pts: "1+", note: "Every point of pierce is more monsters frozen per arrow." },
      { name: "Valkyrie / Decoy", pts: "1 each", note: "A tank that is not you. Decoy is the cheaper of the two." },
      { name: "Dodge / Avoid / Evade", pts: "1 each", note: "Cheap survivability for a character with no shield." },
      { name: "Critical Strike / Penetrate", pts: "1 each", note: "Attack rating for the physical part of the arrow." }
    ],
    levels: [
      { band: "1–11", skills: "One point each in Multiple Shot, Cold Arrow and Ice Arrow for the early levels.", stats: "Dexterity for the bow, rest Vitality; base Energy.", gear: "Any bow; Lore; Stealth; a +bow skills amulet." },
      { band: "12–23", skills: "Cold Arrow takes every point; Freezing Arrow takes over when it opens.", stats: "Strength and Dexterity only for the bow, then Vitality.", gear: "Lore, Stealth, a +cold damage amulet, potions for mana." },
      { band: "24–41", skills: "Freezing Arrow to 20, with one point in Pierce and one in Valkyrie.", stats: "Meet the bow requirements, then Vitality every level.", gear: "Harmony (Tir Ith Sol Ko) in a four-socket bow; Razortail as soon as it drops." },
      { band: "42–74", skills: "Cold Arrow to 20 for the synergy, then Decoy, Dodge, Avoid, Evade and Critical Strike.", stats: "All Vitality from here.", gear: "Melody (Shael Ko Nef) in a +3 Bow Skills base; Nightwing's Veil; Snowclash." },
      { band: "75–99", skills: "Penetrate and the last points wherever you like them.", stats: "All Vitality.", gear: "The finished tier: Melody in a better base, Nightwing's Veil, Ormus' Robes." },
    ],
    gear: {
      starter: [
        "Harmony (Tir Ith Sol Ko) in any four-socket bow — Ko is a Nightmare Countess drop, the rest come from Normal Countess runs",
        "Lore (Ort Sol) for +1 skills",
        "Stealth (Tal Eth) for movement and cast rate until something better",
        "Any +bow skills or +cold damage amulet",
        "Razortail as soon as it drops — 33% pierce"
      ],
      mid: [
        "Melody (Shael Ko Nef) in a +3 Bow Skills base",
        "Nightwing's Veil",
        "Ormus' Robes with a cold skill",
        "Snowclash",
        "Raven Frost",
        "Mara's Kaleidoscope or a +2 amazon skills amulet"
      ],
      endgame: [
        "Ice (Amn Shael Jah Lo) in a four-socket bow — Jah comes from Lower Kurast or the Cow Level, Lo from the Hellforge",
        "Nightwing's Veil with a cold facet",
        "Enigma (Jah Ith Ber) for Teleport",
        "Razortail / Verdungo's",
        "Raven Frost and a second leech or skill ring",
        "Cold Rupture sunder plus cold skillers",
        "Call to Arms + Spirit on swap"
      ]
    },
    stats: {
      plan: "Enough Strength and Dexterity for the bow, then Vitality. No block — you have no shield.",
      note: "Energy stays at base: Freezing Arrow costs mana, so carry potions or a mercenary with Insight."
    },
    breakpoints: [
      { label: "IAS", value: "Freezing Arrow's frames come from the bow base — the class thresholds are on the metrics IAS table, and a slower elite bow needs more off-weapon IAS than a fast one" },
      { label: "FHR", value: "52% → 6 frames (86% → 5)" },
      { label: "Pierce", value: "Razortail plus one point in Pierce is about 100%" }
    ],
    playstyle: [
      "Aim Freezing Arrow at the middle of a pack so the splash covers the edges.",
      "Freeze first, then keep shooting — a frozen pack cannot close the distance.",
      "Let the Valkyrie or Decoy hold the doorway while you shoot over it.",
      "Against a cold-immune boss, rely on the mercenary and Guided Arrow's physical damage, or skip it."
    ],
    pros: ["Freezes everything, so it is the safest bow build", "Cheap to start with Harmony", "Pierce turns one arrow into a line"],
    cons: ["Slow boss damage", "Wants a Cold Rupture before Hell feels smooth", "Mana hungry at low levels"],
    tips: ["The splash is cold damage, so a cold-immune pack is immune to both parts of the arrow — that is what the sunder is for.", "A Harmony bow's Vigor aura makes the walk between packs shorter than the fight."]
  },
  {
    id: "kicker",
    sunder: { charm: "Bone Break", why: "Dragon Talon kicks are physical damage, and the boots decide the number, so a Bone Break is the only charm that matters." },
    updated: "2026-12-09",
    name: "Dragon Talon Kicker",
    class: "Assassin",
    archetype: "Physical melee",
    damage: ["Physical"],
    power: 4,
    gearNeed: 3,
    onlineBy: 24,
    solo: { rating: 3, note: "Cheap to arm — the damage is in the boots — but it is a single-target build that wants Crushing Blow before Hell." },
    farm: [
      { tier: "starter", area: "The Pit, Levels 1–2", why: "The classic starter farm, and the boots alone are enough to clear it." },
      { tier: "mid", area: "River of Flame", why: "Good density on the way in, and the kicks do not need a weapon." },
      { tier: "endgame", area: "Throne of Destruction", why: "Waves and then Baal, which is the fight the boots are for." },
    ],
    summary:
      "Dragon Talon kicks with Crushing Blow and does not care what weapon you hold, so the whole build runs on boots.",
    overview:
      "Dragon Talon is a kick that hits several times in a row against one target, and the damage comes from your boots, not your weapon. That makes it the cheapest melee build in the game to arm: Gore Rider and Guillaume's Face are the build, and a weapon is only a holder for mods. Crushing Blow does the heavy lifting against bosses and high-life monsters, and Death Sentry turns the corpses into clear. It is a boss-killer with a crowd problem — fine against one target, slow against a room.",
    skills: [
      { name: "Dragon Talon", pts: "20", note: "Your damage. Each point adds a kick, up to five on one target." },
      { name: "Venom", pts: "20", note: "Poison on every kick, and it keeps ticking while you reposition." },
      { name: "Burst of Speed", pts: "1–10", note: "Attack speed and movement. Most of your IAS comes from here." },
      { name: "Fade", pts: "1", note: "Resistances and damage reduction when Burst of Speed is not needed." },
      { name: "Shadow Master", pts: "1+", note: "A second body that casts Mind Blast and takes hits for you." },
      { name: "Death Sentry", pts: "1", note: "Corpse Explosion is how a single-target build clears a room." },
      { name: "Mind Blast", pts: "1", note: "Stun and convert — the crowd control that keeps you alive." },
      { name: "Dragon Flight", pts: "1", note: "Teleport-like gap closer and a kick on arrival." }
    ],
    levels: [
      { band: "1–11", skills: "Every point into Dragon Talon; one point in Burst of Speed for the speed.", stats: "Strength and Dexterity only for boots and shield, rest Vitality.", gear: "The best kick boots you can wear; Rhyme (Shael Eth) shield; Lore." },
      { band: "12–23", skills: "Dragon Talon to 20, then Venom takes the points.", stats: "Dexterity only for the shield, Vitality every level.", gear: "Treachery (Shael Thul Lem) for 45% IAS and Fade; a ring with life leech." },
      { band: "24–41", skills: "Venom to 20; one point each in Death Sentry, Mind Blast and Dragon Flight.", stats: "Strength and Dexterity for gear, rest Vitality.", gear: "Guillaume's Face; Gore Rider; Duress when the Um arrives." },
      { band: "42–74", skills: "Fade gets a point; Shadow Master and more Burst of Speed take what is left.", stats: "All Vitality from here.", gear: "Dracul's Grasp for Life Tap; Stormshield for block; Raven Frost." },
      { band: "75–99", skills: "The last points into Burst of Speed and Shadow Master.", stats: "All Vitality.", gear: "The finished tier: Guillaume's Face, Gore Rider, Dracul's Grasp, Stormshield." },
    ],
    gear: {
      starter: [
        "The best kick-damage boots you can wear — exceptional Greaves first",
        "Rhyme (Shael Eth) shield for cannot be frozen and resistances",
        "Treachery (Shael Thul Lem) for 45% IAS and Fade — Lem comes from the Hell Countess or the Hellforge",
        "Lore (Ort Sol) for +1 skills",
        "Any ring with life leech"
      ],
      mid: [
        "Guillaume's Face — Crushing Blow and Deadly Strike",
        "Gore Rider",
        "Dracul's Grasp for Life Tap",
        "Duress (Shael Um Thul) — Um from the Hellforge",
        "Stormshield for block",
        "String of Ears",
        "Raven Frost"
      ],
      endgame: [
        "Shadow Dancer (Myrmidon Greaves) — the kick base and +2 shadow skills",
        "Guillaume's Face",
        "Enigma (Jah Ith Ber) for Teleport — the high runes come from Lower Kurast, cows or Terror Zones",
        "Dracul's Grasp",
        "Stormshield",
        "Highlord's Wrath",
        "Bone Break sunder plus martial arts skillers",
        "Call to Arms on swap"
      ]
    },
    stats: {
      plan: "Enough Strength and Dexterity for the boots and shield, then Vitality. Kicks do not use your weapon's damage, so Strength is only a gear requirement.",
      note: "Do not chase weapon damage. A fast weapon with Crushing Blow or +skills beats a big number you never swing."
    },
    breakpoints: [
      { label: "IAS", value: "Burst of Speed plus gear; kicks use their own table, so test the setup rather than trusting a single number" },
      { label: "FHR", value: "48% → 5 frames (86% → 4)" },
      { label: "Block", value: "75% with Stormshield and enough Dexterity" }
    ],
    playstyle: [
      "Kick the biggest monster in the pack first — Crushing Blow scales with its life, not yours.",
      "Drop Death Sentry on the first corpse and let the room clear itself.",
      "Mind Blast a pack before you walk in; a stunned pack does not swing back.",
      "Use Dragon Flight to close on ranged monsters instead of walking through the arrows."
    ],
    pros: ["Almost no weapon requirement", "Crushing Blow deletes bosses", "Cheap to start compared with other melee builds"],
    cons: ["Single-target clear", "Wants Life Tap or a lot of leech to stay alive", "Short range and no shield skill of its own"],
    tips: ["Kick damage is the boot base times the skill, so upgrade your boots before you upgrade anything else.", "Bone Break plus Crushing Blow is why this build can kill a physical-immune boss that a Whirlwind barbarian has to skip."]
  },
  {
    id: "berserker",
    sunder: { charm: "Black Cleft", why: "Berserk converts your physical damage to magic, so magic immunes are the one thing the build cannot punch through without it." },
    updated: "2026-12-09",
    name: "Berserk Barbarian",
    class: "Barbarian",
    archetype: "Magic melee",
    damage: ["Magic", "Physical"],
    power: 4,
    gearNeed: 4,
    onlineBy: 30,
    solo: { rating: 3, note: "The best single-target killer a Barbarian has, and the worst at staying alive — a Grief and a lot of life make it work." },
    farm: [
      { tier: "starter", area: "Sewers Levels 1–2", why: "Narrow rooms suit a swing that ends a fight in one or two hits." },
      { tier: "mid", area: "River of Flame", why: "Good density on the way in, and the fight is over before the crowd forms." },
      { tier: "endgame", area: "Chaos Sanctuary", why: "The best all-round farm in the game, and magic damage cuts the seals." },
    ],
    summary:
      "Berserk turns your swing into magic damage that ignores almost every immunity, at the cost of your defence.",
    overview:
      "Berserk converts your physical damage into magic damage, which almost nothing resists and which ignores most armour. The price is defence: while you swing, your defence is treated as zero, so every hit that lands on you lands hard. Battle Orders and Shout cover the party and the mercenary, Find Item turns every corpse into a second roll, and War Cry stuns what is about to hit you. With Grief it deletes single targets faster than anything else a Barbarian has; without it, it is a slower Whirlwind that takes more damage.",
    skills: [
      { name: "Berserk", pts: "20", note: "Your damage. Magic damage, and your defence is zero while you swing." },
      { name: "Battle Orders", pts: "20", note: "Life and mana for you, your mercenary and any party." },
      { name: "Shout", pts: "20", note: "Defence for everyone — the counterweight to Berserk's own penalty." },
      { name: "Battle Command", pts: "1", note: "+1 skills for the whole party, cast before the other two." },
      { name: "War Cry", pts: "1", note: "Stun in a radius. The crowd control that keeps you upright." },
      { name: "Natural Resistance", pts: "1+", note: "Resistances without gear slots." },
      { name: "Increased Speed / Iron Skin", pts: "1 each", note: "Movement and a little defence." },
      { name: "Find Item", pts: "1+", note: "A second drop roll on every corpse." },
      { name: "Bash / Stun", pts: "1 each", note: "Prerequisites, and Stun is a backup interrupt." }
    ],
    levels: [
      { band: "1–11", skills: "Bash and Stun carry the early levels; the first Berserk point goes in when it opens.", stats: "Strength and Dexterity for the weapon, rest Vitality.", gear: "Any high-damage weapon; Lore; Stealth; Ancient's Pledge if you use a shield." },
      { band: "12–23", skills: "Every point into Berserk; one each in Battle Command and War Cry.", stats: "Strength and Dexterity only for gear, then Vitality.", gear: "Any life leech ring; Lore; Stealth; Ancient's Pledge." },
      { band: "24–41", skills: "Berserk to 20, then Battle Orders to 20.", stats: "Meet the gear requirements, then Vitality every level.", gear: "Oath (Shael Pul Mal Lum) in a good base when the runes come; Lionheart or Duress." },
      { band: "42–74", skills: "Shout to 20, then one each in Natural Resistance, Increased Speed and Find Item.", stats: "All Vitality; defence is worth nothing while you swing.", gear: "Arreat's Face; String of Ears; Highlord's Wrath; Gore Rider." },
      { band: "75–99", skills: "Find Item and Iron Skin take what is left.", stats: "All Vitality.", gear: "The finished tier: Oath in a better base, Arreat's Face, Duress, Gore Rider." },
    ],
    gear: {
      starter: [
        "Any high-damage weapon — Berserk converts the number on it, so the base matters more than the mods",
        "Lore (Ort Sol)",
        "Stealth (Tal Eth)",
        "Ancient's Pledge (Ral Ort Tal) if you use a shield",
        "Any life leech ring"
      ],
      mid: [
        "Oath (Shael Pul Mal Lum) in a good base — Pul and Mal come slowly from the Countess; the Hellforge is the realistic source",
        "Arreat's Face",
        "Lionheart (Hel Lum Fal) or Duress (Shael Um Thul)",
        "String of Ears",
        "Highlord's Wrath",
        "Gore Rider"
      ],
      endgame: [
        "Grief (Eth Tir Lo Mal Ral) Phase Blade — Lo comes from the Hellforge, Lower Kurast or cows",
        "Enigma (Jah Ith Ber) for Teleport",
        "Arreat's Face with a perfect ruby or an IAS jewel",
        "Highlord's Wrath",
        "Verdungo's Hearty Cord",
        "Gore Rider",
        "Stormshield for the swings you cannot avoid",
        "Black Cleft sunder plus combat skillers",
        "Call to Arms + Spirit on swap"
      ]
    },
    stats: {
      plan: "Enough Strength and Dexterity for the gear, then everything into Vitality. Berserk sets your defence to zero, so life is the armour.",
      note: "Do not put points into Energy. Mana comes from Battle Orders and leech."
    },
    breakpoints: [
      { label: "IAS", value: "The weapon base decides; a Phase Blade is fast enough that Highlord's and Laying of Hands carry the common breakpoints — the class thresholds are on the metrics IAS table" },
      { label: "FHR", value: "48% → 5 frames (86% → 4)" },
      { label: "Defence", value: "Ignore it while swinging — Shout is for the walk in, not the fight" }
    ],
    playstyle: [
      "Cast Battle Command, then Battle Orders, then Shout before every run.",
      "Berserk the biggest target first; a pack of small monsters is Whirlwind's job, not this build's.",
      "War Cry when a pack closes, then swing — the stun is the only defence Berserk leaves you.",
      "Find Item every corpse worth the two seconds, especially champions and uniques."
    ],
    pros: ["Magic damage ignores almost every immunity", "The best single-target melee damage in the game with Grief", "Find Item adds a second drop roll"],
    cons: ["Defence is zero while swinging", "One target at a time", "Wants a Grief before it feels strong"],
    tips: ["Berserk still rolls against attack rating, but Battle Cry and gear carry it; do not spend stat points on Dexterity for it.", "A Black Cleft is worth carrying even with Grief: magic-immune monsters are rare, but they are exactly the ones this build cannot otherwise kill."]
  },
{
    id: "zoo-druid",
    sunder: { charm: "Bone Break", why: "Everything the zoo deals is physical, and Bone Break is the charm that matches it. It is for the hits you land yourself while the pack works." },
    updated: "2026-12-09",
    name: "Zoo Summoner",
    class: "Druid",
    archetype: "Summoner",
    damage: ["Physical"],
    power: 3,
    gearNeed: 1,
    onlineBy: 30,
    solo: { rating: 4, note: "Needs no weapon and no runeword to function: a Grizzly at 30 solos Normal and Nightmare on its own." },
    farm: [
      { tier: "starter", area: "The Pit, Levels 1–2", why: "The wolves take the passage, and nothing in the build needs a weapon." },
      { tier: "mid", area: "Stony Tomb, Levels 1–2", why: "Wide open, so the bear and the wolves can spread out." },
      { tier: "endgame", area: "Chaos Sanctuary", why: "The pets hold the seals while you stay out of the way." },
    ],
    summary:
      "A Grizzly, a pack of wolves and two spirits. Nothing in the build needs a weapon, and nothing in it is fast.",
    overview:
      "The summoning tree gives you a bodyguard that does the fighting. Summon Grizzly at 30 is the tank and the damage; Summon Dire Wolf and Summon Spirit Wolf add two more bodies and feed the Grizzly's damage and attack rating as synergies. Oak Sage raises everyone's life and Heart of Wolverine raises damage and attack rating, so the spirits are part of the damage, not decoration. The build is slow, safe, and it clears Hell without a single rune — but it falls off once +skills stop arriving, and you spend most fights repositioning instead of hitting.",
    skills: [
      { name: "Summon Grizzly", pts: "20", note: "The bear. It tanks, it kills, and everything else in the tree exists to make it better." },
      { name: "Summon Dire Wolf", pts: "20", note: "Three more bodies and a damage synergy for the Grizzly." },
      { name: "Summon Spirit Wolf", pts: "20", note: "Synergy for the Grizzly plus a pack that soaks hits." },
      { name: "Oak Sage", pts: "20", note: "Life for you, the pack and the mercenary. The reason the build survives Hell." },
      { name: "Heart of Wolverine", pts: "rest", note: "Damage and attack rating for every summon. Cast it after Oak Sage." },
      { name: "Raven", pts: "1", note: "Blind on hit — cheap crowd control while the pack closes." },
      { name: "Carrion Vine", pts: "1", note: "Life from corpses, so potions are for emergencies." }
    ],
    levels: [
      { band: "1–11", skills: "Raven gets a point, then Summon Spirit Wolf; one each in Oak Sage and Carrion Vine.", stats: "Strength and Dexterity for gear only, rest Vitality.", gear: "Any +skills helm and amulet you find; Lore." },
      { band: "12–23", skills: "Summon Dire Wolf takes the points; Summon Grizzly gets them all from 30.", stats: "Strength only for what you wear, Vitality every level.", gear: "Spirit sword (Tal Thul Ort Amn); Lore (Ort Sol); Stealth." },
      { band: "24–41", skills: "Summon Grizzly to 20, then Oak Sage.", stats: "Meet the gear requirements, then Vitality.", gear: "An Insight mercenary for mana; a +skills amulet; Spirit sword." },
      { band: "42–74", skills: "Oak Sage to 20, then Summon Spirit Wolf for the synergy.", stats: "All Vitality from here; base Energy.", gear: "Heart of the Oak (Ko Vex Pul Thul); Spirit Monarch; Harlequin Crest." },
      { band: "75–99", skills: "Heart of Wolverine takes everything left.", stats: "All Vitality.", gear: "The finished tier: Heart of the Oak, Spirit Monarch, Harlequin Crest, Arachnid Mesh." },
    ],
    gear: {
      starter: [
        "Any +skills helm and amulet you find",
        "Spirit sword (Tal Thul Ort Amn) — the runes come from the Countess",
        "Lore (Ort Sol) in a two-socket helm",
        "Stealth (Tal Eth) for movement between packs",
        "An Act II mercenary with Insight (Ral Tir Tal Sol) for mana"
      ],
      mid: [
        "Heart of the Oak (Ko Vex Pul Thul) — Ko and Pul from the Hellforge",
        "Spirit Monarch (Tal Thul Ort Amn)",
        "Harlequin Crest",
        "Arachnid Mesh, Magefist, Mara's Kaleidoscope",
        "Beast (Ber Tir Um Mal Lum) only if the runes ever arrive"
      ],
      endgame: [
        "Heart of the Oak plus a 35% FCR Spirit Monarch",
        "Harlequin Crest (Ist), Arachnid Mesh, 2× Stone of Jordan",
        "Call to Arms (Amn Ral Mal Ist Ohm) and Spirit on swap for Battle Orders",
        "Beast (Ber Tir Um Mal Lum) for Fanaticism on the pack",
        "Bone Break sunder, Gheed's Fortune, summoning skillers",
        "Might mercenary with Reaper's Toll or Obedience (Hel Ko Thul Eth Fal)"
      ]
    },
    stats: {
      plan: "Enough Strength and Dexterity for your gear, then everything into Vitality.",
      note: "Base Energy: the vine and Insight cover mana. Do not put points into Strength for a Monarch you will not wear."
    },
    breakpoints: [
      { label: "Cast rate", value: "Recasting the pack is the only cast that matters; FCR is a comfort stat here" },
      { label: "Attack speed", value: "Only your own swings use it — the weapon base decides, see the IAS table" },
      { label: "FHR", value: "99% → 6 frames on a druid, 63% → 7 — worth reaching if you stand in packs" }
    ],
    playstyle: [
      "Summon the Grizzly first, then the wolves, then recast Oak Sage and Heart of Wolverine where you want to fight.",
      "Walk the pack into a room and let it take the first volley; your job is to keep the spirits alive.",
      "Recast the Grizzly on top of a boss instead of walking the whole pack there.",
      "Against physical immunes, use the mercenary's Decrepify or walk past them — the zoo has one damage type."
    ],
    pros: ["No weapon and no runeword required", "The safest Druid in Hardcore terms", "Clears Hell on found gear"],
    cons: ["Slow against single bosses", "One damage type, and minions do not carry your sunder", "Falls off without +skills"],
    tips: ["Recast Oak Sage after it dies, not before — the aura only works while the spirit lives.", "Bone Break does not help the pack; treat physical immunes as a reason to reposition."]
  },
  {
    id: "bone-necro",
    sunder: { charm: "Black Cleft", why: "Bone Spear and Bone Spirit are magic damage, and Black Cleft is the charm that breaks magic immunity." },
    updated: "2026-12-09",
    name: "Bone Caster",
    class: "Necromancer",
    archetype: "Magic caster",
    damage: ["Magic"],
    power: 4,
    gearNeed: 2,
    onlineBy: 30,
    solo: { rating: 4, note: "White is two runes and a wand base with the right staffmod; the build farms from there." },
    farm: [
      { tier: "starter", area: "Maggot Lair Level 3", why: "Tight corridors let one bone wall close the whole room." },
      { tier: "mid", area: "Swampy Pit, Levels 1–3", why: "A short walk from the Flayer Jungle, and the bends suit a wall." },
      { tier: "endgame", area: "Chaos Sanctuary", why: "The seals come in packs, and Bone Spear pierces a line of them." },
    ],
    summary:
      "Bone Spear and Bone Spirit are magic damage, so almost nothing resists them. A caster with a wall in front of it.",
    overview:
      "Bone Spear pierces a line of monsters and Bone Spirit homes on one target, and both deal magic damage — the type the game resists least. Teeth, Bone Wall and Bone Prison are synergies, so the same points that make the damage also make the walls that keep monsters off you. Corpse Explosion turns the first kill into the rest of the pack, and a Clay Golem plus a mercenary hold the doorway while you throw. It is a slow starter: Bone Prison at 24 and Bone Spirit at 30 sit behind four prerequisite points, so the tree only feels finished in the sixties.",
    skills: [
      { name: "Bone Spear", pts: "20", note: "The clear. It pierces, so line the pack up." },
      { name: "Bone Spirit", pts: "20", note: "Boss and single-target damage; it seeks, so it rarely misses." },
      { name: "Teeth", pts: "20", note: "Synergy for both, and a usable early attack." },
      { name: "Bone Wall", pts: "20", note: "Synergy, plus a barrier you can cast without a corpse." },
      { name: "Bone Prison", pts: "rest", note: "Synergy, and the wall that actually traps a pack." },
      { name: "Corpse Explosion", pts: "1+", note: "One point turns a corridor of corpses into a clear." },
      { name: "Bone Armor / Clay Golem / Amplify Damage", pts: "1 each", note: "Absorb, a body, and a curse that helps the mercenary and Corpse Explosion." }
    ],
    levels: [
      { band: "1–11", skills: "One each in Bone Armor, Clay Golem and Amplify Damage; Teeth carries the levels.", stats: "Strength only for gear, rest Vitality; base Energy.", gear: "White (Dol Io) in a wand with +3 Bone Spear; Spirit sword; Lore; Stealth." },
      { band: "12–23", skills: "Teeth takes the points until Bone Spear opens, then Bone Spear.", stats: "Strength toward a Monarch, rest Vitality.", gear: "FCR rings and amulet toward 75%; any +skills shield." },
      { band: "24–41", skills: "Bone Spear to 20, then Bone Spirit and Bone Prison as they open.", stats: "156 Strength for a Monarch, then Vitality every level.", gear: "Spirit Monarch; Skin of the Vipermagi; Harlequin Crest." },
      { band: "42–74", skills: "Bone Spirit to 20, then Bone Wall to 20.", stats: "All Vitality from here.", gear: "Heart of the Oak; Magefist; Arachnid Mesh; Black Cleft sunder." },
      { band: "75–99", skills: "Bone Prison takes the rest of the points.", stats: "All Vitality.", gear: "The finished tier: Heart of the Oak, Spirit Monarch, Harlequin Crest, poison and bone skillers." },
    ],
    gear: {
      starter: [
        "White (Dol Io) in a wand with +3 Bone Spear — Dol and Io come from the Countess",
        "Spirit sword and any +skills shield",
        "Lore (Ort Sol) helm, Stealth (Tal Eth) body",
        "FCR rings and amulet to reach 75%",
        "Act II mercenary with Insight (Ral Tir Tal Sol)"
      ],
      mid: [
        "White in a better base, or Heart of the Oak (Ko Vex Pul Thul)",
        "Spirit Monarch (Tal Thul Ort Amn) — 156 Strength",
        "Skin of the Vipermagi",
        "Harlequin Crest, Arachnid Mesh, Magefist",
        "Black Cleft sunder"
      ],
      endgame: [
        "Heart of the Oak plus a 35% FCR Spirit Monarch",
        "Enigma (Jah Ith Ber) — repositioning is the build's weak point",
        "Harlequin Crest (Ist), Arachnid Mesh, Mara's, 2× Stone of Jordan",
        "Boneflame or Homunculus as a +skills shield",
        "Black Cleft, Gheed's, poison and bone skillers",
        "Call to Arms (Amn Ral Mal Ist Ohm) and Spirit on swap"
      ]
    },
    stats: {
      plan: "156 Strength for a Monarch, then Vitality. Enough Dexterity for gear only.",
      note: "Base Energy: Insight on the mercenary and a mana potion are cheaper than points here."
    },
    breakpoints: [
      { label: "FCR", value: "125% → 9 frames, 75% → 10" },
      { label: "FHR", value: "86% → 6 frames, 152% → 5" },
      { label: "Block", value: "Skip it — the walls are the defence" }
    ],
    playstyle: [
      "Cast Bone Prison in front of a pack, then spear through the gap until the first corpse drops.",
      "Corpse Explosion on the densest part of the pile, not on the monster you just killed.",
      "Bone Spirit on bosses while the mercenary holds them still.",
      "Keep Bone Armor up; recast it after every big hit."
    ],
    pros: ["Magic damage is resisted by almost nothing", "Walls keep melee off you", "Cheap to start with White"],
    cons: ["Slow until Bone Spirit at 30", "Mana hungry without Insight", "Bone Prison can block your own mercenary"],
    tips: ["Amplify Damage raises Corpse Explosion damage — curse before you blow up the pile.", "A White wand with +3 Bone Spear is better than most uniques for this build."]
  },
  {
    id: "zealot",
    sunder: { charm: "Bone Break", why: "Zeal and Sacrifice deal physical damage, and Bone Break is the charm that opens physical immunes to it." },
    updated: "2026-12-09",
    name: "Zealot",
    class: "Paladin",
    archetype: "Physical melee",
    damage: ["Physical"],
    power: 4,
    gearNeed: 5,
    onlineBy: 30,
    solo: { rating: 3, note: "The most gear-hungry Paladin: without a real weapon it is a worse Hammerdin, with Grief it is one of the fastest boss killers." },
    farm: [
      { tier: "starter", area: "Underground Passage Level 2", why: "A short walk from Stony Field, with room to pick the fight." },
      { tier: "mid", area: "River of Flame", why: "Good density on the way in, with room to pick the fight." },
      { tier: "endgame", area: "Chaos Sanctuary", why: "The best all-round farm in the game, and a five-swing build needs packs." },
    ],
    summary:
      "Five swings, Fanaticism, and the highest single-target melee damage a Paladin has. It lives or dies on the weapon.",
    overview:
      "Zeal swings at up to five targets and Sacrifice adds damage to every one of those swings as a synergy. Fanaticism supplies attack speed, damage and attack rating in one aura, and Holy Shield turns the shield into the defence the build needs to stand still. The whole thing is a weapon check: with a Grief (Eth Tir Lo Mal Ral) it deletes bosses faster than anything else on this site, and with a found rare it is a slower Hammerdin that takes more damage. Build it when you already have the weapon, not before.",
    skills: [
      { name: "Zeal", pts: "20", note: "The attack. Five swings at five targets." },
      { name: "Sacrifice", pts: "20", note: "Damage synergy on every Zeal swing." },
      { name: "Fanaticism", pts: "20", note: "Attack speed, damage and attack rating in one aura." },
      { name: "Holy Shield", pts: "20", note: "Block and defence — the reason you can stand in a pack." },
      { name: "Defiance", pts: "1+", note: "Synergy for Holy Shield when the shield needs more." },
      { name: "Charge / Vigor / Redemption", pts: "1 each", note: "Mobility, movement, and life and mana from corpses." }
    ],
    levels: [
      { band: "1–11", skills: "Sacrifice first, one point in Zeal, then every point into Zeal.", stats: "Strength for the armour, Dexterity for block, rest Vitality.", gear: "Black (Thul Io Nef) in a club; Ancient's Pledge shield; Lore; Stealth." },
      { band: "12–23", skills: "Zeal to 20; one point each in Charge and Vigor.", stats: "Dexterity toward 75% block with Holy Shield, rest Vitality.", gear: "Any life leech ring; Black club; Ancient's Pledge shield." },
      { band: "24–41", skills: "Fanaticism to 20, then Holy Shield to 20.", stats: "Strength for the armour, then Vitality every level.", gear: "Oath (Shael Pul Mal Lum) in an ethereal sword; Spirit Monarch; Duress." },
      { band: "42–74", skills: "Sacrifice to 20 for the damage synergy, then Defiance.", stats: "All Vitality once block is at 75%.", gear: "Herald of Zakarum; Guillaume's Face; Gore Rider; Highlord's Wrath." },
      { band: "75–99", skills: "The last points into Redemption and Defiance.", stats: "All Vitality.", gear: "The finished tier: Grief (Eth Tir Lo Mal Ral), Herald of Zakarum, Guillaume's Face, Gore Rider." },
    ],
    gear: {
      starter: [
        "Black (Thul Io Nef) in a club — 40% Crushing Blow for three low runes",
        "Ancient's Pledge (Ral Ort Tal) shield",
        "Lore (Ort Sol), Stealth (Tal Eth)",
        "Any life leech ring",
        "Act II mercenary with Insight (Ral Tir Tal Sol)"
      ],
      mid: [
        "Oath (Shael Pul Mal Lum) in an ethereal sword",
        "Herald of Zakarum or a Spirit Monarch (Tal Thul Ort Amn)",
        "Duress (Shael Um Thul) or Treachery (Shael Thul Lem)",
        "Guillaume's Face, Gore Rider, Highlord's Wrath",
        "Bone Break sunder"
      ],
      endgame: [
        "Grief (Eth Tir Lo Mal Ral) in a Phase Blade — Lo from the Hellforge or Lower Kurast",
        "Exile (Vex Ohm Ist Dol) or Herald of Zakarum",
        "Fortitude (El Sol Dol Lo) body armour",
        "Guillaume's Face (Um), Gore Rider, String of Ears",
        "Highlord's Wrath, Raven Frost, 2/20 gloves",
        "Bone Break, combat skillers, torch",
        "Might mercenary with Reaper's Toll for Decrepify"
      ]
    },
    stats: {
      plan: "Enough Strength for the armor, enough Dexterity for 75% block with Holy Shield, rest Vitality.",
      note: "Attack rating matters less than it looks: Fanaticism and Zeal carry it. Do not spend points on Dexterity for AR."
    },
    breakpoints: [
      { label: "IAS", value: "Weapon-base dependent — check the IAS table for your exact base before buying jewels" },
      { label: "FHR", value: "48% → 5 frames, 86% → 4" },
      { label: "Block", value: "75% with Holy Shield" }
    ],
    playstyle: [
      "Hold Zeal on a pack and let Fanaticism and life leech do the work.",
      "Charge into position, then switch to Fanaticism — never fight with Charge selected.",
      "Against physical immunes, let the mercenary's Decrepify land first, then Zeal through them.",
      "Keep Redemption on between packs for free life and mana."
    ],
    pros: ["Highest single-target melee damage a Paladin has", "Fast with a real weapon", "Tanky with Holy Shield"],
    cons: ["Nothing without a good weapon", "One damage type", "Bone Break costs you 10–20% physical resistance taken"],
    tips: ["Grief's flat damage is added to every Zeal swing — it is worth more than a high-damage rare.", "Build the character after the weapon drops, not before."]
  },
  {
    id: "fire-sorc",
    sunder: { charm: "Flame Rift", why: "Fire Ball and Meteor are the whole build, and Flame Rift is the charm that lets fire damage touch fire immunes." },
    updated: "2026-12-09",
    name: "Fire Sorceress",
    class: "Sorceress",
    archetype: "Fire caster",
    damage: ["Fire"],
    power: 4,
    gearNeed: 2,
    onlineBy: 24,
    solo: { rating: 3, note: "Cheap and fast where fire is not blocked; Act IV is the wall until a Flame Rift arrives." },
    farm: [
      { tier: "starter", area: "Stony Tomb, Levels 1–2", why: "Wide open, so Meteor lands where the pack is going." },
      { tier: "mid", area: "River of Flame", why: "Good density on the way in, and Fire Wall suits the choke." },
      { tier: "endgame", area: "Chaos Sanctuary", why: "The best all-round farm in the game, and the seals walk into the fire." },
    ],
    summary:
      "Fire Ball for the small things, Meteor for the doorway, Fire Wall for anything that walks at you in a line.",
    overview:
      "Fire has the highest raw damage in the sorceress tree and the most monsters immune to it. Fire Ball is the reliable clear, Meteor is the area hit you place ahead of a pack, and Fire Wall turns a corridor into a grinder. Fire Mastery multiplies all of it, and Fire Bolt feeds the synergies. A Flame Rift sunder is the difference between a character that farms Act I and II and one that can go anywhere: it sets fire immunes to 95% resistance, and Fire Mastery then cuts into what is left. Before the charm, keep a cold or physical backup or skip the fire-heavy areas.",
    skills: [
      { name: "Fire Ball", pts: "20", note: "Main attack. Fast, cheap, and it benefits from every synergy." },
      { name: "Meteor", pts: "20", note: "Area damage for doorways, packs and bosses that stand still." },
      { name: "Fire Mastery", pts: "20", note: "Multiplies every fire skill you cast." },
      { name: "Fire Bolt", pts: "20", note: "Synergy for Fire Ball and Meteor." },
      { name: "Fire Wall", pts: "rest", note: "Synergy, and a real skill against anything that walks at you." },
      { name: "Teleport / Static Field / Frozen Armor", pts: "1 each", note: "Mobility, boss damage, and the armour that saves you once." },
      { name: "Warmth", pts: "1", note: "Mana regeneration; Insight finishes the job." }
    ],
    levels: [
      { band: "1–11", skills: "Fire Bolt and Warmth first; one point each in Teleport and Static Field.", stats: "Strength only for gear, rest Vitality; base Energy.", gear: "Stealth (Tal Eth); Lore (Ort Sol); FCR rings to 63%." },
      { band: "12–23", skills: "Fire Ball takes every point from here; one point in Frozen Armor.", stats: "Strength for gear, Vitality every level.", gear: "Lore helm; Spirit sword; an FCR shield; Insight mercenary." },
      { band: "24–41", skills: "Fire Ball to 20, then Meteor and Fire Mastery share the points.", stats: "Strength toward 156 for a Monarch, rest Vitality.", gear: "The Oculus or Heart of the Oak; Spirit Monarch; Magefist." },
      { band: "42–74", skills: "Fire Mastery and Meteor to 20, then Fire Bolt.", stats: "156 Strength, then Vitality; base Energy.", gear: "Tal Rasha's three-piece; Arachnid Mesh; Flame Rift sunder." },
      { band: "75–99", skills: "Fire Wall takes the rest of the points.", stats: "All Vitality.", gear: "The finished tier: Heart of the Oak, Spirit Monarch, Tal Rasha's, Flame Rift sunder." },
    ],
    gear: {
      starter: [
        "Stealth (Tal Eth) and FCR rings to 63%",
        "Lore (Ort Sol) helm",
        "Spirit sword (Tal Thul Ort Amn), any FCR shield",
        "Insight mercenary (Ral Tir Tal Sol) for mana",
        "+fire skill amulet and circlet as they drop"
      ],
      mid: [
        "The Oculus or Heart of the Oak (Ko Vex Pul Thul)",
        "Spirit Monarch (Tal Thul Ort Amn)",
        "Tal Rasha's three-piece set",
        "Magefist, Arachnid Mesh",
        "Flame Rift sunder — the build changes here"
      ],
      endgame: [
        "Eschuta's Temper or Heart of the Oak",
        "Flickering Flame (Nef Pul Vex) helm",
        "Spirit Monarch, Enigma (Jah Ith Ber) for movement",
        "Arachnid Mesh, Mara's, 2× Stone of Jordan",
        "Magefist, War Traveler",
        "Flame Rift, Gheed's, fire skillers, torch",
        "Insight or Infinity mercenary"
      ]
    },
    stats: {
      plan: "156 Strength for a Monarch, then Vitality. Base Energy once Insight is on the mercenary.",
      note: "Do not chase max block on a caster — Teleport and Frozen Armor are the defence."
    },
    breakpoints: [
      { label: "FCR", value: "105% → 8 frames, 200% → 7" },
      { label: "FHR", value: "86% → 7 frames" },
      { label: "Resistance", value: "Overstack fire before equipping Flame Rift — the charm costs 70–90%" }
    ],
    playstyle: [
      "Fire Ball on the move; Meteor on the spot a pack is walking into.",
      "Fire Wall across a doorway, then let melee monsters walk through it.",
      "Static Field a boss down to half before you commit to Meteors.",
      "Skip fire-heavy areas until the Flame Rift is in the inventory, then farm them."
    ],
    pros: ["Highest damage in the sorceress tree", "Cheap to start", "Farms Act I and II faster than any cold build"],
    cons: ["Fire immunes everywhere before the sunder", "Fragile without Teleport discipline", "Meteor needs the pack to stand still"],
    tips: ["Meteor's impact is delayed — lead the pack rather than aiming at it.", "Flame Rift makes Act IV playable; farm Terror Zones for it before you push Hell."]
  }
];

/* ============================================================
   GUIDES
   ============================================================ */

const GUIDES = [
  {
    id: "difficulty-gates",
    published: "2026-12-06",
    updated: "2026-12-11",
    title: "Normal, Nightmare, Hell: when to move",
    category: "Progression",
    readTime: 7,
    summary: "The level bands for every difficulty and act, where all 110 skill points come from, and where to farm when you arrive under-levelled.",
    body: `
      <p>Difficulty in D2R is not a slider — it is the same campaign three times with a level jump between each run. Monsters gain roughly forty levels per difficulty, your resistances are taxed, and experience stops paying for anything far below your level. The game never tells you when to move, so here is the schedule.</p>

      <h2>The bands</h2>
      <div class="table-wrap" tabindex="0"><table class="data">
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
      <p>Hell's penalty is −100% in total, not added to Nightmare's −40%. Nightmare's 40 is replaced by Hell's 100, not stacked on it. The penalty is hidden either way: the panel shows the capped number, so a character at the 75% cap in Nightmare is holding 115 raw resistance and walks into Hell at <strong>+15%</strong>. Check your resistances the moment you arrive, because +15% is thin, and every cursed or extra-strong pack eats into it. Do not enter Hell with negative fire, cold and lightning and expect potions to solve it.</p>
      <ul>
        <li>Casters can go at 65 if their damage skill is maxed. Melee, and anything that has to stand still, wants 70–72.</li>
        <li>Sunder charms only drop from Terror Zone monsters and only once you are level 75 — Hell is where they begin.</li>
        <li>If a Hell act feels like a wall, the fix is usually one resistance item, not five more levels.</li>
      </ul>

      <h2>Where the points come from</h2>
      <p>Two sources, and most players only count the first. You get one skill point per level from 2 to 99 — level 1 pays nothing — and four more from quests in each difficulty. Den of Evil pays one, Radament's Lair pays one, and Izual pays two.</p>
      <div class="table-wrap" tabindex="0"><table class="data">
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
    published: "2026-12-06",
    updated: "2026-12-12",
    title: "From Rogue Encampment to Hell",
    category: "Progression",
    readTime: 9,
    summary: "A levelling roadmap for solo self-found play that skips the wandering: what to do at each level band, which quests are worth the detour, and when to start farming.",
    body: `
      <p>Levelling in D2R is mostly about not wasting time. The game gives you enormous experience for finishing quests and almost nothing for killing random monsters in the wrong area. Follow the quest line, take the rewards that matter, and only start farming when farming is actually better than progressing.</p>
      <p><strong>This guide is for solo self-found play.</strong> One character, no party, no trades, and no public games. Every route below assumes you are alone, and the one place where online play changes the plan is the player count.</p>
      <h2>Solo first: the player count</h2>
      <h3>Offline: set /players</h3>
      <p>In an offline single-player game you can type <code>/players 1</code> to <code>/players 8</code> in the chat box at any time. Each extra player makes monsters live longer and gives more experience, and it improves how much they drop. It does not raise the area level, so it does not change which items can drop. Treat it as a difficulty slider: raise it while your character clears quickly, lower it when kills get slow. Experience per hour is the only number that matters, and a fast <code>/players 3</code> beats a slow <code>/players 8</code>.</p>
      <h3>Online: no /players, and no Tristram runs here</h3>
      <p>The command does not work online. The online answer to slow levelling is a public game — Tristram runs in Act I, Tomb runs in Act II, Baal runs later — and that is a different game: shared drops, someone else's pace, and no control over the player count. This guide does not cover those routes. If you play online alone, follow the same quest order below and ignore the player-count advice.</p>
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
      <p>Baal in Normal is the first real experience farm. Solo, that means clearing the Worldstone Keep and the five minion waves yourself, at the highest player count you can still clear quickly. That carries you from the low 30s to 40+.</p>
      <h2>Levels 40–70: Nightmare</h2>
      <p>Quest through Nightmare normally. Nightmare Countess is the best mid-rune source in the game, Nightmare Andariel and Mephisto drop the gear that carries you into Hell, and Nightmare Baal's minion waves are the standard 60–75 grind — run them alone, at the highest player count you can clear fast. This is the band where you finish your starter runewords and your resistances.</p>
      <h2>Levels 70+: Hell and the real game</h2>
      <p>Enter Hell at 70 if your resistances are positive and you have a plan for immunities. The first priority is reaching 75 so you can equip a sunder charm, then finding the Terror Zones and level 85 areas your build can actually clear. See the metrics page for the area list and the farming guide for target selection.</p>
      <p>Most of the time you lose from here is walking. <a href="guide.html?g=maps">Reading the maps</a> gives the move to make in each area of every act, and says which layouts are random and cannot be read.</p>
      <h3>Respecs</h3>
      <p>You get one free respec per difficulty from the Den of Evil quest, and unlimited respecs afterwards by cubing a Token of Absolution. Do not spend the free ones casually — but do not hoard them either. A build that is not working in Hell is worse than a respec.</p>
      <h3>Larzuk's socket quest</h3>
      <p>One per difficulty. It adds the maximum number of sockets to a white or superior base, which is how most people make their first Spirit, Insight or Call to Arms. Save it for a base you are sure about.</p>
    `
  },
  {
    id: "sunders",
    published: "2026-12-06",
    updated: "2026-12-12",
    title: "Immunities and Sunder Charms",
    category: "Mechanics",
    readTime: 6,
    summary: "How immunity actually works, why a sunder sets resistance to 95%, and how to survive the resistance penalty it hands you.",
    body: `
      <p>Hell difficulty is built around immunities. Every monster with a resistance above 100% is immune to that damage type, and most of the popular farming areas are full of them. Sunder charms are the patch 2.5 answer to that problem.</p>
      <h2>What a sunder actually does</h2>
      <p>A sunder charm does not remove resistance — it caps it. If a monster is immune to the charm's damage type, its resistance is <a href="guide.html?g=numbers#sunder-floor">set to <strong>95%</strong></a> instead of 100% or more. You are still doing almost nothing to it, but you are doing something, and that something can be amplified by -% enemy resistance from Cold Mastery, Conviction, Lower Resist and gear.</p>
      <p>Order matters. The sunder applies first, then your -% resistance effects apply in full because the monster is no longer immune. That is why a sunder plus Cold Mastery is transformative and a sunder alone is not.</p>
      <p>The exact values, with the patch each was checked against, are in <a href="guide.html?g=numbers">the numbers page</a>.</p>
      <h2>Who it works for</h2>
      <p>A sunder charm only helps the character wearing it. It does nothing for your mercenary, your summons, your traps or anyone in your party, because the effect applies to the skills you cast yourself. A skeleton army or a trapper still meets the immune it cannot break, and the charm does not change that; the <a href="guide.html?g=numbers#sunder-who">numbers register</a> holds the rule with its source.</p>
      <h2>The six charms</h2>
      <div class="table-wrap" tabindex="0"><table class="data">
        <thead><tr><th>Charm</th><th>Breaks</th><th>Penalty to you</th></tr></thead>
        <tbody>
          <tr><td>Black Cleft</td><td>Magic immunity</td><td>Magic resistance -45% to -65%</td></tr>
          <tr><td>Bone Break</td><td>Physical immunity</td><td>Physical damage taken +10% to +20%</td></tr>
          <tr><td>Cold Rupture</td><td>Cold immunity</td><td>Cold resistance -70% to -90%</td></tr>
          <tr><td>Crack of the Heavens</td><td>Lightning immunity</td><td>Lightning resistance -70% to -90%</td></tr>
          <tr><td>Flame Rift</td><td>Fire immunity</td><td>Fire resistance -70% to -90%</td></tr>
          <tr><td>Rotting Fissure</td><td>Poison immunity</td><td>Poison resistance -70% to -90%</td></tr>
        </tbody>
      </table></div>
      <h2>How to get one</h2>
      <ul>
        <li>They drop in <strong>Hell Terror Zones</strong>. Since the Reign of the Warlock era the charm that drops is the <strong>Latent</strong> version, which you upgrade into the finished charm; patch 3.2 let magic find pull one from any monster, and patch 3.3 raised the minimum drop level to 75.</li>
        <li>They require <strong>character level 75</strong> to equip.</li>
        <li>They take up three inventory slots, like any grand charm.</li>
      </ul>
      <h2>Living with the penalty</h2>
      <p>A perfect Cold Rupture costs you 70% cold resistance. In Hell, where you are already at -100% before gear, that is a serious problem. Budget for resistance charms and rings <em>before</em> you equip the sunder, and remember that stacking two of the same sunder only deepens the penalty without improving the break.</p>
      <p>Some builds do not need one at all: a Hammerdin's magic damage is rarely resisted, a Wind Druid's Tornado is physical, and a summoner mostly lets minions and Corpse Explosion do the work. Buy one for the builds that need it and skip the rest.</p>
    `
  },
  {
    id: "ladder-runewords",
    published: "2026-12-06",
    updated: "2026-12-06",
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
    published: "2026-12-06",
    updated: "2026-12-12",
    title: "The Mercenary Handbook",
    category: "Gear",
    readTime: 9,
    summary: "Which mercenary to hire, which aura you actually want, and the three-item gear package that keeps them alive in Hell.",
    body: `
      <p>Your mercenary is a second character. In most builds they are the difference between a smooth farm and a constant retreat, and in a few builds — lightning casters, summoners, bowazons — they are the build.</p>

      <h2>The four options</h2>
      <p>There are four hirelings, one per act except Act IV, which has none. Each comes in more than one version, the version decides the skills it uses, and you pick it when you hire and cannot change it afterwards.</p>
      <div class="table-wrap" tabindex="0"><table class="data">
        <thead><tr><th>Act</th><th>Hireling</th><th>Hired from</th><th>Versions, and what each one brings</th></tr></thead>
        <tbody>
          <tr><td class="strong">I</td><td class="strong">Rogue Scout</td><td>Kashya, Rogue Encampment</td><td><strong>Fire</strong>: Inner Sight, Fire Arrow, Exploding Arrow. <strong>Cold</strong>: Inner Sight, Cold Arrow, Freezing Arrow. Bows only, never crossbows. Since 2.4 she can use Amazon bows and gains from +Amazon skills on her gear.</td></tr>
          <tr><td class="strong">II</td><td class="strong">Desert Mercenary</td><td>Greiz, Lut Gholein</td><td>Jab and one aura of your choice. A Normal hire offers Prayer, Defiance or Blessed Aim. A Nightmare or Hell hire offers all six, which adds Thorns, Holy Freeze and Might.</td></tr>
          <tr><td class="strong">III</td><td class="strong">Iron Wolf</td><td>Asheara, Kurast Docks</td><td><strong>Fire</strong>: Fire Bolt, Fire Ball, Enchant. <strong>Cold</strong>: Glacial Spike, Chilling Armor, Ice Blast. <strong>Lightning</strong>: Charged Bolt, Lightning, Static Field.</td></tr>
          <tr><td class="strong">V</td><td class="strong">Barbarian</td><td>Qual-Kehk, Harrogath</td><td><strong>Two-handed</strong>: Bash, Stun, Battle Cry. <strong>Dual wielding</strong>: Frenzy, Iron Skin, Taunt.</td></tr>
        </tbody>
      </table></div>
      <p>The Act II Desert Mercenary is the default because its aura covers the whole party. <strong>Since patch 2.4 the aura is no longer tied to the difficulty you hire in</strong>: Nightmare and Hell both offer all six, so a Might or Holy Freeze hireling is not a Nightmare-only trip any more. Normal still offers the original three. Older guides send you to Nightmare for Might, which was right before 2.4 and is wrong now.</p>
      <p>The other three have their places. The Act I Rogue is a ranged body for a caster who does not want a melee hireling standing in the blast, and since 2.4 she can carry an Amazon bow. The Act V Barbarian is one more body in the pack for a physical build. The Act III Iron Wolf is the weakest of the four; take it for the theme, not for the damage.</p>

      <h2>What to give them</h2>
      <h3>Weapon</h3>
      <ul>
        <li><strong>Insight</strong> — Meditation. The levelling default for anything with mana problems, and it is for you: a hireling has no mana of its own.</li>
        <li><strong>Obedience</strong> — Crushing Blow and big damage for cheap runes.</li>
        <li><strong>Infinity</strong> — Conviction. Mandatory for lightning builds and excellent for fire.</li>
        <li><strong>Lawbringer</strong> — Sanctuary aura and Decrepify procs. Excellent against physical immunes.</li>
        <li><strong>Last Wish</strong> — Might, Life Tap and Crushing Blow in one weapon. Six high runes, so it is the trophy upgrade, not the first one.</li>
        <li><strong>Wrath</strong> — Life Tap and Decrepify procs. It is a bow, so it goes on the Act I Rogue and no other hireling can carry it.</li>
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

      <h2>Recommendations by build</h2>
      <p>Every build on this site, with the hireling and the weapon that answer that build's own problem. Hire the Act II rows in Nightmare or Hell: a Normal hire offers only the first three auras. The build pages say the same thing in their gear tiers, so the two cannot drift apart without one of them being wrong.</p>
      <div class="table-wrap" tabindex="0"><table class="data">
        <thead><tr><th>Build</th><th>Hire</th><th>Weapon</th><th>Why</th></tr></thead>
        <tbody>
          <tr><td class="strong">Hammerdin</td><td>Act II, Holy Freeze</td><td>Insight</td><td>The build has one real need, mana, and the cold aura holds the pack off you while the hammers spin.</td></tr>
          <tr><td class="strong">Blizzard Sorceress</td><td>Act II, Holy Freeze</td><td>Insight</td><td>Meditation pays for Blizzard, and the slow keeps monsters inside the blast.</td></tr>
          <tr><td class="strong">Nova Sorceress</td><td>Act II, Prayer</td><td>Infinity</td><td>Conviction is the damage; Prayer refills a character with no life pool.</td></tr>
          <tr><td class="strong">Summoner Necromancer</td><td>Act II, Might</td><td>Insight</td><td>Might lifts every skeleton, and the polearm pays for curses and Corpse Explosion.</td></tr>
          <tr><td class="strong">Poison Nova Necromancer</td><td>Act II, Prayer</td><td>Insight</td><td>Poison ticks on its own; Prayer and Meditation cover the waiting time.</td></tr>
          <tr><td class="strong">Whirlwind Barbarian</td><td>Act II, Might</td><td>Lawbringer</td><td>Might adds to your swings, and Decrepify reaches the physical immunes you cannot.</td></tr>
          <tr><td class="strong">Travincal Gold Barb</td><td>Act II, Might</td><td>Obedience</td><td>Cheap runes, high damage, and no aura for you to manage while you hork the corpses.</td></tr>
          <tr><td class="strong">Lightning Javazon</td><td>Act II, Prayer</td><td>Infinity</td><td>Conviction is what makes lightning work; the aura matters far less than the polearm.</td></tr>
          <tr><td class="strong">Physical Bowazon</td><td>Act II, Might</td><td>The Reaper's Toll</td><td>Might multiplies physical arrows, and Decrepify covers the physical immunes.</td></tr>
          <tr><td class="strong">Lightning Trapper</td><td>Act II, Prayer</td><td>Infinity</td><td>Your traps are lightning, so Conviction is the upgrade; Insight carries you until then.</td></tr>
          <tr><td class="strong">Mosaic Assassin</td><td>Act II, Holy Freeze</td><td>Lawbringer</td><td>Charges take time to build, so the slow is the point; Sanctuary adds a second damage type.</td></tr>
          <tr><td class="strong">Fury Druid</td><td>Act II, Might</td><td>The Reaper's Toll</td><td>Might and Decrepify both feed a build that deals physical damage only.</td></tr>
          <tr><td class="strong">Wind Druid</td><td>Act II, Holy Freeze</td><td>Insight</td><td>The build runs dry without Meditation, and the slow keeps packs inside the storm while Tornado works.</td></tr>
          <tr><td class="strong">Smiter</td><td>Act II, Might</td><td>Obedience</td><td>Might adds to Smite; leave the hireling at home for Uber Tristram.</td></tr>
          <tr><td class="strong">Demon Binder Warlock</td><td>Act II, Holy Freeze</td><td>Insight</td><td>Mana from Meditation, and a slowed pack while the bound demons work.</td></tr>
          <tr><td class="strong">Eldritch Blade Warlock</td><td>Act II, Holy Freeze</td><td>Insight</td><td>The spells need mana and the melee half needs the pack held in place.</td></tr>
          <tr><td class="strong">Chaos Warlock</td><td>Act II, Prayer</td><td>Infinity</td><td>Conviction lowers fire resistance, which is most of the build's damage, and Prayer covers a thin life bar.</td></tr>
          <tr><td class="strong">Freezing Arrow Magezon</td><td>Act II, Prayer</td><td>Insight</td><td>Freezing Arrow drinks mana, so Meditation is the build, and Prayer keeps you standing.</td></tr>
          <tr><td class="strong">Dragon Talon Kicker</td><td>Act II, Might</td><td>Lawbringer</td><td>Might adds to every kick, and Decrepify answers physical immunes.</td></tr>
          <tr><td class="strong">Berserk Barbarian</td><td>Act II, Might</td><td>Lawbringer</td><td>Berserk drops your defence to nothing, so the hireling has to hold what you cannot.</td></tr>
          <tr><td class="strong">Zoo Summoner</td><td>Act II, Might</td><td>Insight</td><td>Might lifts the whole zoo, and the recasts cost mana the polearm replaces.</td></tr>
          <tr><td class="strong">Bone Caster</td><td>Act II, Prayer</td><td>Insight</td><td>Bone spells and Corpse Explosion eat mana; the hireling is your physical damage.</td></tr>
          <tr><td class="strong">Zealot</td><td>Act II, Might</td><td>The Reaper's Toll</td><td>Might multiplies Zeal, and Decrepify lets a physical build kill physical immunes.</td></tr>
          <tr><td class="strong">Fire Sorceress</td><td>Act II, Holy Freeze</td><td>Infinity</td><td>Conviction beats any aura for fire damage; Insight first, Infinity when the runes come.</td></tr>
        </tbody>
      </table></div>
      <p>Two rows are worth reading twice. The Smiter goes into Uber Tristram without a hireling, because the fight deletes mercenaries and the build does not need one. The Mosaic Assassin is the build that benefits least from Conviction, because it already deals three damage types; it wants a body that survives while the charges build.</p>
      <p>Wrath is the one mercenary weapon this table does not recommend, and the reason is the base: it is a bow, so only the Act I Rogue can hold it. A bow build that already hires her can give her a Wrath, and the Life Tap and Decrepify procs then cover what a physical arrow cannot.</p>
      <p>Pride is the other recipe on this page that is not a damage weapon. It carries a level 16 to 20 Concentration aura, which lifts everything a physical build does, so a Fury Druid, a Whirlwind Barbarian or a Physical Bowazon gives up a damage polearm for it once the runes exist. The runes are Cham, Sur, Io and Lo, which is why it is a last step and not a first one: two of those four are among the rarest in the game.</p>

      <h2>Keeping them alive</h2>
      <p>Feed them potions manually, because they will not drink on their own. Since 2.4 the hire menu offers hirelings at your character's level, and a hireling gains levels with you after that, up to level 98, so you no longer rehire one that fell behind. Since Resurrected the difficulty you hire in changes which versions are offered, not the hireling's stats or its growth.</p>
      <p>A hireling has no mana pool: its skills cost it nothing, so an Insight polearm is for you and not for the mercenary. Resistances take the same difficulty penalty yours do, which is why a Hell hireling wants resistance gear more than a Normal one does. And your sunder charm does not help their damage, because the effect only applies to the character holding it.</p>
    `
  },
  {
    id: "magic-find",
    published: "2026-12-06",
    updated: "2026-12-11",
    title: "Magic Find, Player Counts and Terror Zones",
    category: "Farming",
    readTime: 10,
    summary: "How magic find actually scales, why clear speed beats another 200%, and the builds that wear it without slowing down.",
    body: `
      <p>Magic find is the most misunderstood stat in the game. It does not add item drops — it shifts the quality roll of items that were going to drop anyway, and it does so with heavy diminishing returns.</p>
      <h2>The diminishing returns</h2>
      <p>The effective bonus for a given quality is <code>MF × K / (MF + K)</code>, where K is 250 for uniques, 500 for sets and 600 for rares. What that means in practice:</p>
      <div class="table-wrap" tabindex="0">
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
      <div class="table-wrap" tabindex="0">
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
      <p>After you beat Baal on a difficulty, Terror Zones rotate every thirty minutes. A terrorised area's monster level is raised to roughly your character level plus two, capped at <a href="guide.html?g=numbers#tz-cap-hell">96 for standard monsters, 98 for champions and 99 for uniques</a>, which means:</p>
      <ul>
        <li>Monsters give experience appropriate to your level, all the way to 99.</li>
        <li>Item level scales, so Terror Zone grand charms can roll the best affixes.</li>
        <li>Sunder charms drop on Hell only, as Latent charms you upgrade.</li>
      </ul>
      <p>For most players the Terror Zone is simply "the best place to be right now", provided your build can handle its immunities. If it cannot, a fixed level 85 area is a better use of the hour.</p>
      <h2>Best builds for magic find</h2>
      <p>Comfortable magic find means the number you can wear in Hell without the run getting slower. A build that can hold 400% but clears in twice the time is not a farming build — it is a trophy.</p>
      <div class="table-wrap" tabindex="0">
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
    published: "2026-12-06",
    updated: "2026-12-12",
    title: "Rune Farming: How and Where",
    category: "Farming",
    readTime: 9,
    summary: "Every rune source in Resurrected, what it actually drops, the player count and run length that make it work, and which runewords each one pays for.",
    body: `
      <p>Rune drops ignore magic find completely — the stat only shifts the quality of items that were going to drop anyway, and a rune is not a quality roll. What decides your runes is monster level and how many level-appropriate monsters you kill per hour. That leaves two plans: <strong>target</strong> a source with a special rune table, or farm a dense high-level area for <strong>volume</strong>. The good ladder start uses both.</p>
      <h2>The sources, and what they really drop</h2>
      <div class="table-wrap" tabindex="0"><table class="data">
        <thead><tr><th>Source</th><th>Where</th><th>Rune range</th><th>Why farm it</th></tr></thead>
        <tbody>
          <tr><td>The Countess</td><td>Forgotten Tower 5, Black Marsh (Act I)</td><td>Normal El–Ral; Nightmare to Io (regular drops to Ko); Hell to Ist (regular drops to Lo)</td><td>The only reliable low and mid rune faucet. Also drops Keys of Terror.</td></tr>
          <tr><td>The Hellforge</td><td>River of Flame (Act IV quest)</td><td>Normal El–Amn; Nightmare Sol–Um; Hell Hel–Gul</td><td>One guaranteed rune per character per difficulty, with equal odds across the range.</td></tr>
          <tr><td>Lower Kurast superchests</td><td>Lower Kurast (Act III, Hell)</td><td>High runes, up to Ber</td><td>No combat, short runs, and the best high-rune odds per hour in single player.</td></tr>
          <tr><td>The Cow Level</td><td>Rogue Encampment portal (Hell)</td><td>Every rune in the game, Zod included</td><td>Raw density. Nothing beats killing a screen at a time.</td></tr>
          <tr><td>Travincal council</td><td>Travincal (Act III, Hell)</td><td>Very high runes, at very low odds</td><td>Short runs, plus gold and charms. The classic gold barb route.</td></tr>
          <tr><td>Chaos Sanctuary</td><td>River of Flame (Act IV, Hell)</td><td>Every rune the area level allows</td><td>Seal bosses, dense packs, and Diablo at the end.</td></tr>
          <tr><td>Terror Zones</td><td>Thirty-minute rotation (Hell, after Baal)</td><td>Every rune, plus sunder charms</td><td>The highest monster levels in the game. Volume with a bonus.</td></tr>
        </tbody>
      </table></div>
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
    published: "2026-12-06",
    updated: "2026-12-12",
    title: "Uber Tristram, Start to Finish",
    category: "Endgame",
    readTime: 8,
    summary: "Keys, organs, three bosses and one torch. The full chain, the gear check, and the mistakes that get people killed.",
    body: `
      <p>Uber Tristram is the endgame encounter in D2R and the only source of the Hellfire Torch. It is not hard once you know the chain — it is just unforgiving of bad preparation.</p>
      <h2>Step 1: collect keys</h2>
      <div class="table-wrap" tabindex="0"><table class="data">
        <thead><tr><th>Key</th><th>Boss</th><th>Location</th><th>Act</th><th>Nearest waypoint</th></tr></thead>
        <tbody>
          <tr><td>Terror Key</td><td>The Countess</td><td>Forgotten Tower, Level 5 (Black Marsh)</td><td>Act&nbsp;I</td><td>Black Marsh</td></tr>
          <tr><td>Hate Key</td><td>The Summoner</td><td>Arcane Sanctuary</td><td>Act&nbsp;II</td><td>Arcane Sanctuary</td></tr>
          <tr><td>Destruction Key</td><td>Nihlathak</td><td>Halls of Vaught</td><td>Act&nbsp;V</td><td>Halls of Pain</td></tr>
        </tbody>
      </table></div>
      <p>The Black Marsh waypoint is a short walk from the tower. The Arcane Sanctuary waypoint is inside the Sanctuary itself. The Halls of Pain waypoint is one level above Nihlathak, so you take the stairs down from it.</p>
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
    published: "2026-12-06",
    updated: "2026-12-06",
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
      <p>The rest of the cube — gem upgrades, socket rolls, item tier upgrades and the repair recipes — is in <a href="guide.html?g=horadric-cube">the cube recipe guide</a>.</p>
    `
  },
  {
    id: "gemstones",
    published: "2026-12-10",
    updated: "2026-12-10",
    title: "Gemstones: every gem, every quality",
    category: "Gear",
    readTime: 6,
    summary: "What each of the seven gems gives in a weapon, a helm or armour and a shield, the five qualities, and the ladder from chipped to perfect.",
    body: `
      <p>Gems are the one thing you never run out of. They drop in every act, they come out of chests and urns, and almost every one you find is useful for something: a socket, a craft or the next gem up.</p>
      <h2>What a perfect gem gives</h2>
      <p>The same gem is three different items depending on where you put it, so the socket decides what you keep. These are the perfect values; every step down the ladder is weaker.</p>
      <div class="table-wrap" tabindex="0"><table class="data">
        <thead><tr><th>Gem</th><th>In a weapon</th><th>In a helm or body armour</th><th>In a shield</th></tr></thead>
        <tbody>
          <tr><td class="strong">Ruby</td><td>15–20 fire damage</td><td>+38 life</td><td>40% fire resistance</td></tr>
          <tr><td class="strong">Sapphire</td><td>10–14 cold damage</td><td>+38 maximum mana</td><td>40% cold resistance</td></tr>
          <tr><td class="strong">Topaz</td><td>1–40 lightning damage</td><td>24% better chance of magic items</td><td>40% lightning resistance</td></tr>
          <tr><td class="strong">Emerald</td><td>100 poison damage over 7 seconds</td><td>+10 Dexterity</td><td>40% poison resistance</td></tr>
          <tr><td class="strong">Amethyst</td><td>+150 attack rating</td><td>+10 Strength</td><td>+30 defence</td></tr>
          <tr><td class="strong">Diamond</td><td>+68% damage to undead</td><td>+100 attack rating</td><td>+19% all resistances</td></tr>
          <tr><td class="strong">Skull</td><td>4% life steal and 3% mana steal</td><td>replenish life 5, regenerate 19% mana</td><td>attacker takes 20 damage</td></tr>
        </tbody>
      </table></div>

      <h2>The five qualities</h2>
      <p>Every gem comes in five qualities: chipped, flawed, normal, flawless and perfect. The game asks level 1 for a chipped gem, then 5, 12, 15 and 18 for a perfect one, so a perfect gem is usable long before your character is finished.</p>
      <ul>
        <li><strong>Upgrade</strong> — three gems of the same type and quality make one of the next quality. Three chipped make one flawed, three flawed make one normal, and so on up to three flawless for one perfect.</li>
        <li><strong>The cost in chipped gems</strong> — 81 chipped gems of one type make one perfect gem of that type. That sounds like a lot until you look at a full stash after twenty levels.</li>
        <li><strong>No way down</strong> — the cube only upgrades gems. There is no recipe that turns a perfect gem back into a flawless one, so do not burn a perfect on a socket you will replace next act.</li>
        <li><strong>Gem shrines</strong> — a gem shrine upgrades one gem you are carrying. Walk into it with the type you are shortest of.</li>
      </ul>

      <h2>What each one is for</h2>
      <ul>
        <li><strong>Topaz</strong> — magic find in a helm or armour, lightning resistance in a shield. A three socket helm full of perfect topazes is the cheapest magic find gear in the game.</li>
        <li><strong>Ruby</strong> — life in armour and helm, fire resistance in a shield. It is also the gem for blood crafts.</li>
        <li><strong>Amethyst</strong> — Strength in a helm or armour when a base asks for more than you have, attack rating in a weapon, and the gem for caster crafts.</li>
        <li><strong>Diamond</strong> — all resistances in a shield. Three perfect diamonds in a three socket shield is 57% to every resistance, which fixes a bad Hell start on its own.</li>
        <li><strong>Sapphire</strong> — mana in a helm or armour, cold resistance in a shield, and the cost of the hit power craft.</li>
        <li><strong>Emerald</strong> — Dexterity in armour, poison resistance in a shield, and the gem for safety crafts.</li>
        <li><strong>Skull</strong> — life and mana leech in a weapon, regeneration in a helm. Perfect skulls are also the price of rerolling a rare item.</li>
      </ul>

      <h2>What to socket, and what not to</h2>
      <p>A gem in a socket is spent unless you pay to get it back. The cube empties a socketed item with a Hel rune and a Scroll of Town Portal, and that recipe destroys what was inside. So socket for the next twenty levels, not for the next hour.</p>
      <ul>
        <li>Magic find first: topazes in a helm you already wear.</li>
        <li>Life next: rubies in body armour, because every build is short of life in Hell.</li>
        <li>Resistances when they are negative: diamonds in a shield, one element at a time in the others.</li>
        <li>Do not socket chipped or flawed gems past Act I. Upgrade them instead.</li>
      </ul>

      <h2>Keep them, do not sell them</h2>
      <p>Gems sell for very little and buy recipes you cannot get any other way. Keep a pile of every type, upgrade as the stash fills, and spend the perfect ones on sockets, crafts and rerolls. The recipes that use them are in <a href="guide.html?g=horadric-cube">the cube guide</a>; which jewels and charms earn a slot is in <a href="guide.html?g=gems-jewels-charms">the stash guide</a>; the socket recipes for white bases are in <a href="guide.html?g=bases-and-sockets">the bases guide</a>.</p>
    `
  },
  {
    id: "horadric-cube",
    published: "2026-12-10",
    updated: "2026-12-10",
    title: "Horadric Cube: the recipes that matter",
    category: "Mechanics",
    readTime: 8,
    summary: "Gem upgrades, socket rolls, item tier upgrades, rerolls, repairs and potions: every cube recipe a solo player actually uses, with the runes and gems each one costs.",
    body: `
      <p>The Horadric Cube is the only crafting station in the game. Most of its recipes are not worth the ingredients, but a dozen of them decide what your character can wear. This page lists those, with the exact cost, so you can stop guessing at the cube screen.</p>

      <h2>Gems and runes</h2>
      <ul>
        <li><strong>Gem upgrade</strong> — three gems of the same type and quality make one of the next quality, up to perfect. There is no recipe that goes the other way.</li>
        <li><strong>Rune upgrade</strong> — three runes of one type make one of the next type up, from El to Zod. The full ladder, and what you already own, is on the <a href="runes.html">rune checker</a>.</li>
        <li><strong>Low quality to normal</strong> — a low quality weapon plus an Eld rune and a chipped gem becomes a normal weapon. A low quality armour plus an El rune and a chipped gem becomes a normal armour.</li>
      </ul>

      <h2>Sockets in a white base</h2>
      <p>These four recipes work on a normal or ethereal base with no sockets. They roll a random number of sockets, from one up to the maximum that base can hold at its item level. Superior items and items that already have sockets cannot be used.</p>
      <div class="table-wrap" tabindex="0"><table class="data">
        <thead><tr><th>Base</th><th>Runes and gem</th><th>Sockets</th></tr></thead>
        <tbody>
          <tr><td class="strong">Weapon</td><td>Ral + Amn + perfect amethyst</td><td>1 to 6</td></tr>
          <tr><td class="strong">Body armour</td><td>Tal + Thul + perfect topaz</td><td>1 to 4</td></tr>
          <tr><td class="strong">Helm</td><td>Ral + Thul + perfect sapphire</td><td>1 to 3</td></tr>
          <tr><td class="strong">Shield</td><td>Tal + Amn + perfect ruby</td><td>1 to 4</td></tr>
        </tbody>
      </table></div>
      <ul>
        <li><strong>Magic weapon</strong> — three chipped gems plus a magic weapon give a socketed magic weapon with one or two sockets. The item is rerolled, so it is a levelling trick, not an endgame one.</li>
        <li><strong>Empty a socketed item</strong> — a Hel rune plus a Scroll of Town Portal empties the sockets and destroys whatever was in them.</li>
      </ul>
      <p>Larzuk gives the maximum socket count with no roll. When to use the quest and when to gamble on the cube is in <a href="guide.html?g=bases-and-sockets">the bases guide</a>.</p>

      <h2>Upgrade an item's base</h2>
      <p>These recipes keep every property the item had and move it to a better base. Ethereal items stay ethereal, and sockets and their contents stay in place. This is how a low level unique becomes usable in Hell.</p>
      <div class="table-wrap" tabindex="0"><table class="data">
        <thead><tr><th>Item</th><th>From</th><th>To</th><th>Cost</th></tr></thead>
        <tbody>
          <tr><td class="strong">Unique weapon</td><td>normal</td><td>exceptional</td><td>Ral + Sol + perfect emerald</td></tr>
          <tr><td class="strong">Unique weapon</td><td>exceptional</td><td>elite</td><td>Lum + Pul + perfect emerald</td></tr>
          <tr><td class="strong">Unique armour, helm or shield</td><td>normal</td><td>exceptional</td><td>Tal + Shael + perfect diamond</td></tr>
          <tr><td class="strong">Unique armour, helm or shield</td><td>exceptional</td><td>elite</td><td>Ko + Lem + perfect diamond</td></tr>
          <tr><td class="strong">Set weapon</td><td>normal</td><td>exceptional</td><td>Ral + Sol + perfect emerald</td></tr>
          <tr><td class="strong">Set weapon</td><td>exceptional</td><td>elite</td><td>Lum + Pul + perfect emerald</td></tr>
          <tr><td class="strong">Set armour, helm or shield</td><td>normal</td><td>exceptional</td><td>Tal + Shael + perfect diamond</td></tr>
          <tr><td class="strong">Set armour, helm or shield</td><td>exceptional</td><td>elite</td><td>Ko + Lem + perfect diamond</td></tr>
          <tr><td class="strong">Rare weapon</td><td>normal</td><td>exceptional</td><td>Ort + Amn + perfect sapphire</td></tr>
          <tr><td class="strong">Rare weapon</td><td>exceptional</td><td>elite</td><td>Fal + Um + perfect sapphire</td></tr>
          <tr><td class="strong">Rare armour, helm or shield</td><td>normal</td><td>exceptional</td><td>Ral + Thul + perfect amethyst</td></tr>
          <tr><td class="strong">Rare armour, helm or shield</td><td>exceptional</td><td>elite</td><td>Ko + Pul + perfect amethyst</td></tr>
        </tbody>
      </table></div>
      <p>Check the Strength and Dexterity of the new base before you spend the runes. An upgraded armour that you cannot wear is worse than the one you started with.</p>

      <h2>Reroll an item</h2>
      <ul>
        <li><strong>Magic item</strong> — three perfect gems of any types plus a magic item produce a new magic item of the same type, at the same item level. This works on charms and jewels too, which is how a grand charm you like gets a second roll.</li>
        <li><strong>Rare item</strong> — six perfect skulls plus a rare item produce a new rare of the same type, but the item level drops. Use it on a rare you found early, not on one from a Terror Zone.</li>
        <li><strong>Rare item, higher item level</strong> — a perfect skull plus a rare item plus a Stone of Jordan. Two Stones of Jordan are not worth the roll for most players.</li>
        <li><strong>One socket in a rare</strong> — three perfect skulls plus a rare item plus a Stone of Jordan. Only rare items can be given a socket this way, and only one.</li>
      </ul>

      <h2>Repair and recharge</h2>
      <ul>
        <li><strong>Weapon</strong> — an Ort rune repairs any non-ethereal weapon.</li>
        <li><strong>Armour</strong> — a Ral rune repairs any non-ethereal armour, including helms and shields.</li>
        <li><strong>Recharge</strong> — a weapon plus an Ort rune and a chipped gem repairs and recharges it. Armour plus a Ral rune and a flawed gem does the same.</li>
      </ul>
      <p>Repairs cost gold at a vendor, so these recipes are for the item you are carrying in the field or for a charged staff you rely on.</p>

      <h2>Potions</h2>
      <ul>
        <li>Three healing potions plus three mana potions plus a chipped gem make a rejuvenation potion.</li>
        <li>The same six potions plus a normal gem make a full rejuvenation potion.</li>
        <li>Three rejuvenation potions make one full rejuvenation potion.</li>
      </ul>

      <h2>Crafts, tokens and sunder charms</h2>
      <ul>
        <li><strong>The four crafts</strong> — blood uses a perfect ruby, caster a perfect amethyst, hit power a perfect sapphire and safety a perfect emerald, each with one rune and one jewel on a magic base. Which bases and which runes is in <a href="guide.html?g=crafting">the crafting guide</a>.</li>
        <li><strong>Token of Absolution</strong> — the four essences from Andariel and Duriel, Mephisto, Diablo and Baal combine into a full respec. Keep one.</li>
        <li><strong>A latent sunder charm</strong> — a Latent charm plus its perfect gem, a rune and a Worldstone shard becomes a usable sunder charm. What the charms do and what they cost you is in <a href="guide.html?g=sunders">the sunder guide</a>.</li>
      </ul>
      <p>Everything else in the cube is a gamble with a high rune inside it. If a recipe costs a rune you had to cube up to, and the result is random, skip it until the character is finished.</p>
    `
  },
  {
    id: "maps",
    published: "2026-12-10",
    updated: "2026-12-10",
    title: "Reading the maps: act by act",
    category: "Progression",
    readTime: 9,
    summary: "How the area layouts are built, which areas never change, and the direction to go in the areas that do, act by act.",
    body: `
      <p>Most of the game is a corridor with a monster in it, but a few areas decide how long a run takes: the Catacombs, the Durance of Hate, the River of Flame, the Worldstone Keep. The game builds these from tiles, and the tiles follow rules. Learn the rules and you stop walking into dead ends.</p>
      <p><strong>These are schematics, not screenshots.</strong> The shapes and distances are simplified to show where things are relative to each other. Nothing here is copied from the game.</p>

      <h2>The one rule worth learning</h2>
      <p>Speedrunners say a way is to the left, right or straight of the way you came in. That does not mean the left wall. It means the exit tile is turned 90 degrees clockwise from the tile you entered by:</p>
      <ul>
        <li><strong>Left</strong> — the exit is a quarter turn clockwise from your entrance.</li>
        <li><strong>Right</strong> — the exit is a quarter turn the other way.</li>
        <li><strong>Straight</strong> — the exit faces the same way as the entrance.</li>
        <li><strong>Three rights make a left</strong> — a map can chain its turns, so an exit that should be on your right arrives on your left after three rights. If the direction feels wrong, you have already turned too often.</li>
      </ul>
      <p>Hugging a wall is a fallback, not a rule. It works on maps that happen to wrap, and it fails on the two that matter most, the Durance of Hate level 2 and the Forgotten Tower, where the stairs can sit in the middle of the floor.</p>
      <p><strong>Read every direction below as the usual case, not a promise.</strong> They come from speedrun routing and community maps, and players do not always agree — the Forgotten Tower and the Maggot Lair are the two argued ones. Where a turn does not pay off, go back to the junction you passed and take the other branch before you search the whole floor.</p>

      <h2>Act I</h2>
      <div class="table-wrap" tabindex="0"><table class="data">
        <thead><tr><th>Area</th><th>Layout</th><th>The move</th></tr></thead>
        <tbody>
          <tr><td class="strong">Forgotten Tower 1–4</td><td>Rules</td><td>Usually left of your entrance on every floor, and the stairs can sit mid-floor, so do not follow the wall.</td></tr>
          <tr><td class="strong">Jail 1 and 2</td><td>Rules</td><td>From the entrance: left is the waypoint, straight is the next level. From the waypoint: left is the next level.</td></tr>
          <tr><td class="strong">Jail 3</td><td>Rules</td><td>Left leads to the Inner Cloister.</td></tr>
          <tr><td class="strong">Barracks</td><td>Rules</td><td>The exit to the Jail is left of the entrance or opposite it. Find the Malus first; it tells you which way the exit faces.</td></tr>
          <tr><td class="strong">Catacombs 1 and 3</td><td>Random</td><td>No rule. Walk a spiral and do not re-walk a room you have seen.</td></tr>
          <tr><td class="strong">Catacombs 2</td><td>Rules</td><td>Usually to your right from the waypoint. If the stairs are not there, check the other side before you leave the level.</td></tr>
          <tr><td class="strong">Catacombs 4</td><td>Fixed</td><td>Two rooms, then a hall with a blood pool, then the double doors to Andariel.</td></tr>
          <tr><td class="strong">Outer and Inner Cloister</td><td>Fixed</td><td>The Cathedral entrance is in a fixed place, and from the Cathedral the Catacombs stairs are in the right wing at the back.</td></tr>
          <tr><td class="strong">Cave, Hole and Pit, level 2</td><td>Fixed</td><td>One room plan each. The sparkly chest is in the same place every game.</td></tr>
          <tr><td class="strong">Tristram</td><td>Fixed</td><td>One layout. Cain's cage is in the middle.</td></tr>
        </tbody>
      </table></div>

      <h2>Act II</h2>
      <div class="table-wrap" tabindex="0"><table class="data">
        <thead><tr><th>Area</th><th>Layout</th><th>The move</th></tr></thead>
        <tbody>
          <tr><td class="strong">Sewers 2</td><td>Rules</td><td>From the entrance: left is the waypoint, straight is the next level. From the waypoint: left is the next level.</td></tr>
          <tr><td class="strong">Sewers 3</td><td>Rules</td><td>Left leads to Radament.</td></tr>
          <tr><td class="strong">Halls of the Dead 1</td><td>Rules</td><td>Left is the next level.</td></tr>
          <tr><td class="strong">Halls of the Dead 2</td><td>Rules</td><td>From the entrance: left is the next level, straight is the waypoint. From the waypoint: right is the next level.</td></tr>
          <tr><td class="strong">Halls of the Dead 3</td><td>Rules</td><td>Left is Bloodwitch the Wild and the Horadric Cube.</td></tr>
          <tr><td class="strong">Maggot Lair 1–3</td><td>Rules, argued</td><td>It is a spiral. One set of guides says keep right, another says walk it counter-clockwise; both work if you do not turn back. Level 3: Coldworm and the Staff of Kings lie straight on.</td></tr>
          <tr><td class="strong">Claw Viper Temple 1</td><td>Rules</td><td>Left is the next level.</td></tr>
          <tr><td class="strong">Arcane Sanctuary</td><td>Fixed hub</td><td>Four arms from one hub, the waypoint is in the hub, and the Summoner is at the tip of a random arm. Three of the arms end in a super chest.</td></tr>
          <tr><td class="strong">Canyon of the Magi</td><td>Fixed</td><td>Seven tomb entrances in a fixed order along the two north walls. The true tomb is the symbol the Summoner's glyphs leave out, and your quest log names it.</td></tr>
          <tr><td class="strong">Tal Rasha's tomb</td><td>Rules</td><td>Left leads to the orifice. In a false tomb the same left turn leads to the golden chest.</td></tr>
        </tbody>
      </table></div>

      <figure class="map-fig">
        <svg viewBox="0 0 560 300" role="img" aria-label="Arcane Sanctuary schematic: a central hub with the waypoint, and four arms, one of them ending at the Summoner">
          <rect x="12" y="12" width="536" height="276" rx="10" fill="none" stroke="#3a2f22"/>
          <path d="M280 150 L280 40 M280 150 L280 260 M280 150 L120 150 M280 150 L450 150" stroke="#3d3122" stroke-width="40" stroke-linecap="round"/>
          <circle cx="280" cy="150" r="40" fill="#241c14" stroke="#c9a45f" stroke-width="2"/>
          <circle cx="280" cy="150" r="6" fill="#c9a45f"/>
          <text x="280" y="176" text-anchor="middle" font-size="11" fill="#cbbd9e">waypoint</text>
          <circle cx="280" cy="44" r="9" fill="none" stroke="#c9a45f" stroke-width="2"/>
          <text x="280" y="26" text-anchor="middle" font-size="11" fill="#c9a45f">Summoner? portal</text>
          <circle cx="120" cy="150" r="8" fill="#6b5a3c"/>
          <circle cx="450" cy="150" r="8" fill="#6b5a3c"/>
          <circle cx="280" cy="260" r="8" fill="#6b5a3c"/>
          <text x="120" y="176" text-anchor="middle" font-size="11" fill="#9d8f76">super chest</text>
          <text x="450" y="176" text-anchor="middle" font-size="11" fill="#9d8f76">super chest</text>
          <text x="280" y="286" text-anchor="middle" font-size="11" fill="#9d8f76">super chest</text>
        </svg>
        <figcaption>Arcane Sanctuary: you arrive in the hub next to the waypoint. The Summoner's arm is random, so check the arms from the hub, not from the outside.</figcaption>
      </figure>

      <h2>Act III</h2>
      <div class="table-wrap" tabindex="0"><table class="data">
        <thead><tr><th>Area</th><th>Layout</th><th>The move</th></tr></thead>
        <tbody>
          <tr><td class="strong">Spider Forest, Great Marsh, Flayer Jungle</td><td>Rules</td><td>Each is a grid of wide tiles with a river through every one of them. Follow the river. A camp is marked by two poles with a gap in the trees; one camp holds a waypoint, one holds a dungeon.</td></tr>
          <tr><td class="strong">Durance of Hate 1</td><td>Rules</td><td>Left is the next level.</td></tr>
          <tr><td class="strong">Durance of Hate 2</td><td>Rules</td><td>From the entrance: left is the waypoint, straight is the stairs. From the waypoint: left is the stairs. Do not hug the wall; the stairs can be in the middle.</td></tr>
          <tr><td class="strong">Durance of Hate 3</td><td>Fixed</td><td>One layout. The portal to Act IV is in the middle of the chamber and Mephisto stands above it, to the north-east.</td></tr>
          <tr><td class="strong">Travincal</td><td>Fixed</td><td>One layout: the Causeway from the top, the Temple of Light at the far end, the Council in front of it.</td></tr>
          <tr><td class="strong">The six temples and the Sewers 2</td><td>Fixed</td><td>One room plan each; only the entrance you use changes.</td></tr>
        </tbody>
      </table></div>

      <figure class="map-fig">
        <svg viewBox="0 0 560 300" role="img" aria-label="Durance of Hate level 3 schematic: the portal in the middle of the chamber and Mephisto to the north-east">
          <rect x="12" y="12" width="536" height="276" rx="10" fill="none" stroke="#3a2f22"/>
          <rect x="60" y="50" width="440" height="200" rx="8" fill="#1d1710" stroke="#3a2f22"/>
          <rect x="270" y="110" width="140" height="110" rx="6" fill="#241c14" stroke="#c9a45f" stroke-width="1.5"/>
          <path d="M340 150 l18 20 -18 20 -18 -20 z" fill="#c9a45f"/>
          <text x="340" y="205" text-anchor="middle" font-size="11" fill="#cbbd9e">portal to Act IV</text>
          <circle cx="340" cy="92" r="10" fill="#8f3b2a" stroke="#c9a45f" stroke-width="1.5"/>
          <text x="358" y="96" font-size="12" fill="#c9a45f">Mephisto</text>
          <path d="M75 235 h40" stroke="#c9a45f" stroke-width="2" stroke-dasharray="5 5"/>
          <text x="75" y="258" font-size="11" fill="#9d8f76">stairs from level 2</text>
        </svg>
        <figcaption>Durance of Hate level 3 never changes. Deal with the Council on the way in, and do not walk past Mephisto to look for the portal.</figcaption>
      </figure>

      <h2>Act IV</h2>
      <div class="table-wrap" tabindex="0"><table class="data">
        <thead><tr><th>Area</th><th>Layout</th><th>The move</th></tr></thead>
        <tbody>
          <tr><td class="strong">River of Flame</td><td>Rules</td><td>From the entrance: straight is the waypoint and the Chaos Sanctuary, left or right is the Hellforge. The City of the Damned waypoint sits by the River of Flame entrance.</td></tr>
          <tr><td class="strong">Chaos Sanctuary</td><td>Fixed shape</td><td>Four arms around a star, and five seals. Enter from the south-west. Two seals in the north-west arm, one in the north-east, two in the south-east.</td></tr>
        </tbody>
      </table></div>

      <figure class="map-fig">
        <svg viewBox="0 0 560 320" role="img" aria-label="Chaos Sanctuary schematic: four arms around a central star, with two seals north-west, one north-east and two south-east">
          <rect x="12" y="12" width="536" height="296" rx="10" fill="none" stroke="#3a2f22"/>
          <path d="M262 160 L172 74" stroke="#3d3122" stroke-width="46" stroke-linecap="round"/>
          <path d="M298 160 L388 74" stroke="#3d3122" stroke-width="46" stroke-linecap="round"/>
          <path d="M298 170 L388 256" stroke="#3d3122" stroke-width="46" stroke-linecap="round"/>
          <path d="M262 170 L172 256" stroke="#2c2418" stroke-width="46" stroke-linecap="round" stroke-dasharray="4 7"/>
          <circle cx="280" cy="165" r="40" fill="#241c14" stroke="#c9a45f" stroke-width="1.5"/>
          <text x="280" y="170" text-anchor="middle" font-size="12" fill="#c9a45f">star</text>
          <circle cx="196" cy="96" r="8" fill="#c9a45f"/>
          <circle cx="158" cy="140" r="8" fill="#c9a45f"/>
          <text x="150" y="70" text-anchor="middle" font-size="11" fill="#cbbd9e">2 seals · Vizier</text>
          <circle cx="388" cy="96" r="8" fill="#c9a45f"/>
          <text x="404" y="70" text-anchor="middle" font-size="11" fill="#cbbd9e">1 seal · De Seis</text>
          <circle cx="372" cy="238" r="8" fill="#c9a45f"/>
          <circle cx="330" cy="274" r="8" fill="#c9a45f"/>
          <text x="388" y="282" text-anchor="middle" font-size="11" fill="#cbbd9e">2 seals · Infector</text>
          <text x="150" y="286" text-anchor="middle" font-size="11" fill="#9d8f76">you enter here</text>
        </svg>
        <figcaption>Chaos Sanctuary: five seals and three seal bosses. Diablo appears at the star once the last seal opens.</figcaption>
      </figure>

      <h2>Act V</h2>
      <div class="table-wrap" tabindex="0"><table class="data">
        <thead><tr><th>Area</th><th>Layout</th><th>The move</th></tr></thead>
        <tbody>
          <tr><td class="strong">Crystalline Passage</td><td>Rules</td><td>From the entrance: left is the Glacial Trail, straight is the Frozen River, right is the waypoint. From the waypoint: straight is the Glacial Trail, right is the Frozen River.</td></tr>
          <tr><td class="strong">Glacial Trail</td><td>Rules</td><td>Left is the Frozen Tundra, straight is the Drifter Cavern, right is the room with the golden chest.</td></tr>
          <tr><td class="strong">Ancients' Way</td><td>Rules</td><td>From the entrance: left is the Arreat Summit, straight is the Icy Cellar, right is the waypoint.</td></tr>
          <tr><td class="strong">Worldstone Keep 1 and 3</td><td>Random</td><td>No rule. Sweep the edges and keep a mental line of where you have been.</td></tr>
          <tr><td class="strong">Worldstone Keep 2</td><td>Rules</td><td>From the waypoint, the stairs to level 3 are to your right. Walking the outer edge counter-clockwise finds them if you lose the line.</td></tr>
          <tr><td class="strong">Halls of Pain</td><td>Three shapes</td><td>Three fixed shapes only. The way to the Halls of Vaught leaves the central hub, and the entrance turns with the waypoint: waypoint east, entrance south; waypoint south, entrance west; waypoint west, entrance north.</td></tr>
          <tr><td class="strong">Halls of Vaught</td><td>Fixed shape</td><td>A cross with four halls and Nihlathak in one of them. The right hall is marked with a pair of red eyes on the wall at its mouth.</td></tr>
          <tr><td class="strong">Throne of Destruction</td><td>Fixed</td><td>One layout. You enter at the south-west, Baal waits at the north-east, and the five waves come in order from Act I to Act V.</td></tr>
        </tbody>
      </table></div>

      <figure class="map-fig">
        <svg viewBox="0 0 560 300" role="img" aria-label="Throne of Destruction schematic: the entrance at the bottom left, Baal on a dais at the top right, and five waves in front of the steps">
          <rect x="12" y="12" width="536" height="276" rx="10" fill="none" stroke="#3a2f22"/>
          <rect x="60" y="40" width="440" height="220" rx="8" fill="#1d1710" stroke="#3a2f22"/>
          <rect x="360" y="56" width="120" height="60" rx="6" fill="#241c14" stroke="#c9a45f" stroke-width="1.5"/>
          <text x="420" y="82" text-anchor="middle" font-size="11" fill="#c9a45f">Baal</text>
          <text x="420" y="100" text-anchor="middle" font-size="10" fill="#9d8f76">dais and portal</text>
          <g fill="#6b5a3c">
            <circle cx="150" cy="160" r="7"/><circle cx="190" cy="175" r="7"/><circle cx="230" cy="190" r="7"/><circle cx="270" cy="205" r="7"/><circle cx="310" cy="220" r="7"/>
          </g>
          <text x="150" y="140" font-size="10" fill="#9d8f76">waves 1–5</text>
          <path d="M80 232 h36" stroke="#c9a45f" stroke-width="2" stroke-dasharray="5 5"/>
          <text x="80" y="258" font-size="11" fill="#9d8f76">you enter here</text>
        </svg>
        <figcaption>Throne of Destruction: Colenzo, Achmel, Bartuc, Ventar, Lister, in that order, in front of the steps. The waves start once the room is empty.</figcaption>
      </figure>

      <figure class="map-fig">
        <svg viewBox="0 0 560 300" role="img" aria-label="Halls of Vaught schematic: a cross of four halls with a pair of red eyes marking the hall that holds Nihlathak">
          <rect x="12" y="12" width="536" height="276" rx="10" fill="none" stroke="#3a2f22"/>
          <path d="M280 150 L280 50 M280 150 L280 250 M280 150 L140 150 M280 150 L420 150" stroke="#3d3122" stroke-width="44" stroke-linecap="round"/>
          <circle cx="280" cy="150" r="30" fill="#241c14" stroke="#c9a45f" stroke-width="1.5"/>
          <circle cx="266" cy="88" r="4" fill="#b3402c"/>
          <circle cx="282" cy="88" r="4" fill="#b3402c"/>
          <text x="280" y="40" text-anchor="middle" font-size="11" fill="#cbbd9e">eyes here → Nihlathak</text>
          <text x="104" y="154" text-anchor="middle" font-size="11" fill="#9d8f76">hall</text>
          <text x="456" y="154" text-anchor="middle" font-size="11" fill="#9d8f76">hall</text>
          <text x="280" y="282" text-anchor="middle" font-size="11" fill="#9d8f76">hall</text>
          <text x="280" y="166" text-anchor="middle" font-size="10" fill="#c9a45f">hub</text>
        </svg>
        <figcaption>Halls of Vaught: the red eyes are painted at the mouth of the hall Nihlathak is in. Look at the wall before you pick a hall.</figcaption>
      </figure>

      <figure class="map-fig">
        <svg viewBox="0 0 560 300" role="img" aria-label="Canyon of the Magi schematic: seven tomb entrances in a fixed order along the north walls, with the waypoint and the portal to the Arcane Sanctuary in the south">
          <rect x="12" y="12" width="536" height="276" rx="10" fill="none" stroke="#3a2f22"/>
          <path d="M70 70 H490" stroke="#3d3122" stroke-width="16"/>
          <g fill="#c9a45f">
            <rect x="100" y="62" width="16" height="10"/><rect x="160" y="62" width="16" height="10"/><rect x="220" y="62" width="16" height="10"/><rect x="280" y="62" width="16" height="10"/><rect x="340" y="62" width="16" height="10"/><rect x="400" y="62" width="16" height="10"/><rect x="456" y="62" width="16" height="10"/>
          </g>
          <g font-size="10" fill="#9d8f76" text-anchor="middle">
            <text x="108" y="90">circle</text><text x="168" y="90">crescent</text><text x="228" y="90">square</text><text x="288" y="90">broken box</text><text x="348" y="90">double V</text><text x="408" y="90">triangle</text><text x="464" y="90">circle-crescent</text>
          </g>
          <text x="280" y="120" text-anchor="middle" font-size="11" fill="#cbbd9e">the seven tombs, always in this order</text>
          <circle cx="120" cy="215" r="7" fill="#c9a45f"/>
          <text x="120" y="240" text-anchor="middle" font-size="11" fill="#cbbd9e">waypoint</text>
          <path d="M120 250 v20" stroke="#c9a45f" stroke-width="2" stroke-dasharray="5 5"/>
          <text x="120" y="286" text-anchor="middle" font-size="11" fill="#9d8f76">portal from the Arcane</text>
        </svg>
        <figcaption>Canyon of the Magi: the tomb symbols are in the same order every game. The quest log names the true one, and the Summoner's glyphs leave it out.</figcaption>
      </figure>

      <h2>What this page does not fix</h2>
      <p>Some areas are random by design: Catacombs 1 and 3, the Worldstone Keep 1 and 3, and the outdoor zones of Acts I to III. No rule exists for them, and any page that promises one is guessing. The best you can do is clear in a spiral, keep to one wall of an outdoor zone, and leave a room before you forget which door you came in by.</p>
      <p>One rule above is argued between two good sources: the turn in the Maggot Lair. Try both and keep the one that works for you.</p>

      <h2>Where this comes from</h2>
      <p>The tile rule and the direction tables come from the community map-reading guides (Maxroll's map reading page, the Amazon Basin wiki and the PD2 pathfinding notes), not from Blizzard documentation, which describes no layouts at all. They are checked against each other where they agree. The schematics are drawn for this page from those written descriptions, so treat them as directions, not distances.</p>
    `
  },
  {
    id: "solo",
    published: "2026-12-06",
    updated: "2026-12-06",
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
      <div class="table-wrap" tabindex="0"><table class="data">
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
      </table></div>
      <h2>Builds that do not need a trade</h2>
      <p>The summoner necromancer and the lightning trapper clear Hell in gear they find on the way. The hammerdin and blizzard sorceress need two Spirit bases and very little else. Builds built around Infinity, Grief or two Mosaics are still playable solo — but plan on a second character to farm for them, because that is the honest solo route.</p>
      <h2>Ladder-only caveats</h2>
      <p>Some runewords are ladder-only to create. Check your mode before you plan a build around one; the safest solo plan uses only the recipes available where you actually play.</p>
      <h2>Write it down</h2>
      <p>The other thing solo changes is that nobody else saw it happen. Keep a line about each session — where you were, what dropped, what nearly killed you. Six months from now that notebook is worth more than the character. The chronicles section will show you what that looks like when someone does it properly.</p>
    `
  },
{
    id: "patch-history",
    published: "2026-12-09",
    updated: "2026-12-11",
    title: "What D2R changed, and when",
    category: "Mechanics",
    readTime: 8,
    summary: "Terror Zones, sunder charms, the 2.4 areas, the ladder runewords and the Warlock: the changes this site's advice is built on, in the order they arrived.",
    body: `
      <p>Diablo II: Resurrected is not the 2000 game with better art. It has had systems added underneath it, and most of the advice on this site only makes sense because of them. This page is the short history, so you can tell which rule is old, which is new, and which one changed again after it shipped.</p>

      <p>Dates are deliberately loose in places. Patch numbers are given only where the change is well known; anything that has been reworked more than once is described by what it does now, not by the patch that first did it.</p>

      <h2>Terror Zones</h2>
      <p>Terror Zones arrived after launch, in the 2.5 era. One area at a time is marked as terrorised: its monsters are raised toward your character level, its drops improve, and it pays experience at a level where the rest of the game has stopped paying.</p>
      <ul>
        <li><strong>They require a finished difficulty.</strong> You unlock Terror Zones in a difficulty after you kill Baal there, so Nightmare Terror Zones open at the end of Nightmare and Hell ones at the end of Hell.</li>
        <li><strong>The zone scales to you.</strong> Hell Terror Zones go up to roughly your level plus two, capped in the nineties. That is why they are the answer to the last ten levels.</li>
        <li><strong>The rotation is short.</strong> It was hourly for years. Since the Warlock expansion it rotates every thirty minutes, and consumables can terrorise a whole act of your choice.</li>
        <li><strong>They drop sunder charms.</strong> This is the reason a cold Sorceress can farm Hell at all.</li>
      </ul>

      <h2>Sunder charms</h2>
      <p>Sunder charms came with Terror Zones, and they changed what "immune" means. A charm does not remove immunity: it sets the immune monster's resistance to 95% for the holder, and then your -% enemy resistance gear applies on top.</p>
      <div class="table-wrap" tabindex="0"><table class="data">
        <thead><tr><th>Change</th><th>What it means for a solo player</th></tr></thead>
        <tbody>
          <tr><td class="strong">Six charms, one per damage type</td><td>Magic, physical, cold, lightning, fire and poison each have one charm. You wear one and it costs you resistance to that same type.</td></tr>
          <tr><td class="strong">Level 75 and Hell</td><td>They only drop in Hell Terror Zones, from champions, uniques, super uniques and bosses, and only for a character at 75 or above.</td></tr>
          <tr><td class="strong">Conviction and Lower Resist are weaker after one</td><td>Both are cut to a fifth of their value once a sunder is applied. A sunder is not a replacement for Infinity; it is what Infinity works through.</td></tr>
          <tr><td class="strong">Latent charms and Heralds</td><td>The Warlock expansion added Heralds, which appear in Terror Zones, and Latent Sunder Charms that can be upgraded. The original six still drop from Terror Zone elites.</td></tr>
        </tbody>
      </table></div>
      <p>The full mechanic, including the penalty each charm carries, is in <a href="guide.html?g=sunders">the sunder guide</a>. Every build page here names the one charm it wants and why.</p>

      <h2>The areas patch 2.4 added</h2>
      <p>Patch 2.4 raised a group of existing areas to level 85, which is the level that lets them drop every item in the game. Before it, Hell farming was a short list: the Pit, Ancient Tunnels, the Mausoleum, Chaos Sanctuary and the Worldstone Keep.</p>
      <div class="table-wrap" tabindex="0"><table class="data">
        <thead><tr><th>Act</th><th>Areas made level 85 in 2.4</th></tr></thead>
        <tbody>
          <tr><td class="strong">I</td><td>Underground Passage Level 2</td></tr>
          <tr><td class="strong">II</td><td>Stony Tomb, Levels 1–2</td></tr>
          <tr><td class="strong">III</td><td>Arachnid Lair, Swampy Pit Levels 1–3, Sewers Levels 1–2</td></tr>
          <tr><td class="strong">V</td><td>Abaddon, Pit of Acheron, Drifter Cavern, Infernal Pit, Icy Cellar</td></tr>
        </tbody>
      </table></div>
      <p>The practical effect is that almost every act now has a farm your build can reach without a long walk. The <a href="metrics.html#areas">areas tab</a> lists them with their nearest waypoint.</p>

      <h2>Runewords and the ladder</h2>
      <p>Ladder seasons added recipes that non-ladder characters could not make. That rule has moved more than once, and it still is not uniform. What is true now:</p>
      <ul>
        <li><strong>Offline single player can make the season recipes.</strong> A solo self-found run is not locked out of them by being offline.</li>
        <li><strong>Flickering Flame</strong> arrived in 2.4 as a ladder recipe and became craftable in non-ladder online play in 2.6.</li>
        <li><strong>Mosaic</strong> arrived in 2.6. It is the odd one: it cannot be made on ladder at all now, and it can be made in non-ladder and offline play. The whole Mosaic Assassin build depends on that.</li>
        <li><strong>Metamorphosis, Cure, Bulwark, Mania, Hysteria, Ground, Temper and Hearth</strong> were rebalanced in the 3.3 era and held to ladder play in the base game, while the rest of the season rollover opened up for non-ladder characters. Sources disagree about what the expansion does to those eight; the <a href="guide.html?g=numbers#ladder-rules">register</a> sets out both readings.</li>
        <li><strong>Some recipes still need a ladder character.</strong> The list is not worth memorising, because it changes with the season. Check the runeword's own entry in the game before you spend the runes.</li>
      </ul>
      <p>The recipes themselves, with the runes in order, are on the <a href="metrics.html#runewords">runewords tab</a>. Where each rune comes from is in <a href="guide.html?g=rune-farming">the rune farming guide</a>.</p>

      <h2>The Warlock</h2>
      <p>The Warlock is the first new class added to Diablo II in twenty-five years, and it arrived with the Reign of the Warlock expansion in February 2026. It is a paid expansion on top of Resurrected, not a patch, and a character made in it can be converted forward from the base game but not back.</p>
      <ul>
        <li><strong>Three trees:</strong> demons, eldritch blades and chaos. The demon tree binds pets, the blade tree is a melee hybrid, and the chaos tree is ground-effect fire and poison.</li>
        <li><strong>Sigils and grimoires:</strong> the class places sigils under packs and carries grimoires as off-hand items. That is why its gear advice looks different from the other eight classes.</li>
        <li><strong>It is new, so its numbers are still settling.</strong> The class was reworked in the patches after launch. Where a breakpoint or a build changed, this site says what the current game does, and build pages carry the date they were last checked.</li>
      </ul>
      <p>The three Warlock builds are <a href="build.html?b=demon-binder">the demon binder</a>, <a href="build.html?b=eldritch-blade">the eldritch blade</a> and <a href="build.html?b=chaos-warlock">the chaos warlock</a>.</p>

      <h2>What else the expansion added</h2>
      <ul>
        <li><strong>Heralds.</strong> Boss-type hunters that spawn in Terror Zones and grow more dangerous each time one finds you. Higher tiers drop more.</li>
        <li><strong>Colossal Ancients.</strong> A new endgame fight alongside Uber Tristram. The <a href="guide.html?g=ubers">Uber guide</a> covers the torch; the Ancients are a separate hunt.</li>
        <li><strong>Quality of life.</strong> A bigger shared stash, a loot filter and achievements. None of it changes a build, all of it changes how long a farming session takes.</li>
      </ul>

      <h2>How to use this page</h2>
      <p>If a guide tells you a sunder charm fixes an immune pack, that is a 2.5-era rule and still true. If it tells you the Terror Zone rotates hourly, it is out of date: it is thirty minutes now. If it tells you a runeword is ladder-only, check, because the 3.3 era kept only eight of them that way and freed the rest.</p>
      <p>Start from <a href="builds.html">the roster</a> if you want a character that uses these systems, or from <a href="metrics.html">the numbers</a> if you want the tables behind them.</p>
    `
  },
  {
    id: "drop-locations",
    published: "2026-12-09",
    updated: "2026-12-10",
    title: "Where your gear actually drops",
    category: "Gear",
    readTime: 9,
    summary: "Target farming for a solo character: which boss or area to run for each slot, which uniques come from where, and what is not worth the walk.",
    body: `
      <p>Solo self-found means no trading, so every item on a build page is an item you have to find. That turns gear into a route problem. Most slots have one target that is clearly better than the rest, and running it a hundred times beats running everything once.</p>

      <p>This page does not give drop odds, because the odds depend on player count, magic find and the monster, and a wrong number is worse than no number. It gives the target and the reason.</p>

      <h2>The two level checks</h2>
      <p>An item cannot drop from a monster that is too low level, and no amount of runs fixes it.</p>
      <ul>
        <li><strong>The base has a level.</strong> A monster must be at least that level for the base item to appear at all. This is why a low area never gives you an elite body armour.</li>
        <li><strong>The unique has a level too.</strong> The unique version sits in a treasure class, and the monster must reach it. Griffon's Eye is the standard example: Mephisto cannot drop it at all, however many times you run him.</li>
        <li><strong>Level 85 areas pass both checks.</strong> Every item in the game can drop in one. That is what "level 85 area" means, and it is why the list matters more than any single boss.</li>
      </ul>

      <h2>The targets</h2>
      <div class="table-wrap" tabindex="0"><table class="data">
        <thead><tr><th>Slot</th><th>Target</th><th>Why it is the best solo source</th></tr></thead>
        <tbody>
          <tr><td class="strong">Rings</td><td>Andariel, Nightmare and Hell</td><td>The classic Stone of Jordan and Raven Frost run. Nightmare Andariel is fast, safe and has the best odds on the ring that matters most for a caster.</td></tr>
          <tr><td class="strong">Amulets</td><td>Mephisto, Hell</td><td>Mara's Kaleidoscope and Tal Rasha's amulet. The same run also pays most of the body armour on this page.</td></tr>
          <tr><td class="strong">Helms</td><td>Mephisto for Harlequin Crest; Andariel, Diablo and Baal for Andariel's Visage</td><td>Harlequin Crest is the common Mephisto drop that every build wants. Andariel's Visage needs a higher treasure class, so it comes from the later bosses and the level 85 areas.</td></tr>
          <tr><td class="strong">Body armour</td><td>Mephisto, Hell</td><td>Skin of the Vipermagi, Tal Rasha's guardianship and most of the mid-tier uniques. No other target is close for the time spent.</td></tr>
          <tr><td class="strong">Belts</td><td>Mephisto, Hell</td><td>Arachnid Mesh and Razortail both come from the same run. Razortail alone is worth the trip for a javazon.</td></tr>
          <tr><td class="strong">Boots</td><td>Mephisto and Andariel; Baal for elite bases</td><td>Gore Rider is a Mephisto and Andariel drop. Elite boots with the right base need a higher area, so Baal or a level 85 zone.</td></tr>
          <tr><td class="strong">Javelins</td><td>Andariel, Mephisto and Baal, Hell</td><td>Titan's Revenge is the standard Amazon weapon and it is not a ladder-only item. Any of the three will do; pick the one your build clears fastest.</td></tr>
          <tr><td class="strong">Sorceress helms</td><td>Level 85 areas, Diablo, Baal</td><td>Griffon's Eye sits above Mephisto's treasure class. The Pit, Ancient Tunnels, Chaos Sanctuary and the Worldstone Keep are the realistic sources.</td></tr>
          <tr><td class="strong">Weapons and bases</td><td>Level 85 areas and Terror Zones</td><td>Elite bases for Spirit, Insight and Grief, plus white and ethereal bases. Density beats a boss here, because you want many rolls, not one good one.</td></tr>
          <tr><td class="strong">Everything</td><td>Baal and the Worldstone Keep</td><td>The highest monster levels in the base game. Slow to reach, but the only place outside Terror Zones where the top treasure classes are routine.</td></tr>
        </tbody>
      </table></div>

      <h2>Items worth the walk</h2>
      <p>A page cannot hold every item, so this one holds the names a solo character actually hunts. Each is already named above with its target; this is the same list sorted by what you are looking for. The <a href="items.html">item list</a> has every unique and set item in the game with the level it needs, and each build page says which of these its gear tiers ask for.</p>
      <ul>
        <li><strong>Rings and amulets:</strong> Stone of Jordan and Raven Frost from Andariel, Mara's Kaleidoscope and Tal Rasha's amulet from Mephisto.</li>
        <li><strong>Helms:</strong> Harlequin Crest from Mephisto; Andariel's Visage from Andariel, Diablo or Baal.</li>
        <li><strong>Body armour:</strong> Skin of the Vipermagi and Tal Rasha's guardianship, both from Mephisto.</li>
        <li><strong>Belts and boots:</strong> Arachnid Mesh and Razortail from Mephisto; Gore Rider from Mephisto or Andariel.</li>
        <li><strong>Weapons:</strong> Titan's Revenge from Andariel, Mephisto or Baal; elite bases and Griffon's Eye from the level 85 areas.</li>
        <li><strong>Runes:</strong> the Countess, at the difficulty your runes can handle. The <a href="guide.html?g=rune-farming">rune farming guide</a> has the rest.</li>
      </ul>

      <h2>Boss by boss</h2>
      <ul>
        <li><strong>Andariel</strong> — the fastest act boss to reach from a waypoint, and the best ring source in the game. Do her on Nightmare for the first Stone of Jordan, then on Hell for the rest.</li>
        <li><strong>Mephisto</strong> — the workhorse. Helms, body armour, belts, amulets and boots in one short run. If you only learn one route, learn this one.</li>
        <li><strong>Diablo</strong> — Chaos Sanctuary is dense, the seal bosses are free rolls, and Diablo himself reaches the top treasure classes. A finished character's farm.</li>
        <li><strong>Baal</strong> — the highest level boss, and the last few waves of the Throne are worth more than Baal himself for experience.</li>
        <li><strong>Pindleskin</strong> — one waypoint and a short walk, and he rolls a wide unique and set table. The standard "I have two minutes" run.</li>
        <li><strong>The Countess</strong> — not a gear target. She is the rune target: Tal, Ral, Ort and Thul in Normal, up to Ist in Hell, plus keys.</li>
      </ul>

      <h2>Runes are a different problem</h2>
      <p>Magic find does nothing for runes. They are gated by monster level and by special drop tables, so they are farmed on purpose, not found on the way.</p>
      <ul>
        <li><strong>The Countess</strong> for everything up to Ist, on every difficulty.</li>
        <li><strong>The Hellforge</strong> for one guaranteed rune per difficulty. A rushed mule is a real strategy in single player.</li>
        <li><strong>Lower Kurast superchests</strong> for high runes at high player counts, offline only in practice.</li>
        <li><strong>Terror Zones</strong> for volume at the highest monster levels, plus the sunder charms.</li>
      </ul>
      <p>The routes, run lengths and which runeword each source pays for are in <a href="guide.html?g=rune-farming">the rune farming guide</a>.</p>

      <h2>What not to farm</h2>
      <ul>
        <li><strong>Act bosses below Hell once you can clear Hell.</strong> The experience is gone and the treasure classes are too low. Nightmare Andariel is the one exception, for rings.</li>
        <li><strong>Random monsters in a low area.</strong> If the area cannot drop the item, the run cannot pay. Check the level first.</li>
        <li><strong>A boss your build cannot kill quickly.</strong> Two minutes on Mephisto beats eight minutes on Baal, every time, for gear.</li>
        <li><strong>Countess for high runes.</strong> Her table stops well below the runes an endgame runeword needs. Use her for the low and mid runes and cube up deliberately.</li>
        <li><strong>The same area forever.</strong> If a slot is capped by treasure class, move to a level 85 zone instead of running the boss a hundred more times.</li>
      </ul>

      <h2>Putting it together</h2>
      <p>A practical solo route is Andariel for rings, Mephisto for everything else that is mid-tier, Chaos Sanctuary or a level 85 area for the top of the table, and whatever Terror Zone is up when you want experience or a sunder charm.</p>
      <p>Each build page names the items it wants, so <a href="builds.html">pick a build</a> and read its gear tiers before you plan a route. The <a href="metrics.html#areas">areas tab</a> has the level 85 list with waypoints.</p>
      <p>Every target above is a walk as well as a fight. <a href="guide.html?g=maps">Reading the maps</a> gives the way through the areas that have one — the Durance of Hate, the Chaos Sanctuary, the Worldstone Keep — and says which layouts are random.</p>
    `
  },
{
    id: "bases-and-sockets",
    published: "2026-12-09",
    updated: "2026-12-09",
    title: "Bases, sockets and Larzuk",
    category: "Gear",
    readTime: 7,
    summary: "Which white bases are worth keeping, how many sockets each one can hold, and how to spend three Larzuk quests without wasting one.",
    body: `
      <p>A runeword is only as good as the item you put it in. The runes decide the effect; the base decides the sockets, the Strength requirement and whether the runeword ever fits. Most failed runewords in this game are not bad luck — they are a good rune set in the wrong base.</p>
      <h2>White and grey, nothing else</h2>
      <p>Runewords go into normal (white) or ethereal (grey) items only. A superior base works too, and it is usually the best version of a base you can find, because superior items roll enhanced damage or defence on top. Magic, rare, set and unique items cannot hold a runeword, even if they have sockets.</p>
      <ul>
        <li><strong>Normal</strong> — the plain white base. This is what you look for.</li>
        <li><strong>Superior</strong> — white with a bonus. Fine for runewords, but you cannot add sockets to it with the cube recipe.</li>
        <li><strong>Ethereal</strong> — higher damage or defence and lower requirements, but it cannot be repaired. Good for a mercenary weapon, bad for anything you plan to keep forever.</li>
        <li><strong>Low quality</strong> — cracked and crude items. The cube can repair them into normal quality, but it is rarely worth the runes.</li>
      </ul>

      <h2>Larzuk: three socket jobs per character</h2>
      <p>Larzuk's reward from the Siege on Harrogath quest adds sockets to one item. You get it once per difficulty, so three times per character. The rule that matters: on a white or ethereal base, Larzuk adds the <strong>maximum number of sockets that base can hold at its item level</strong> — no roll, no luck.</p>
      <p>On magic items he adds one or two sockets, and on rare, set and unique items he adds one. That is why the quest is spent on runeword bases and almost nothing else. Two exceptions people regret:</p>
      <ul>
        <li>Do not spend it on a base you will replace next act. A three-socket Crystal Sword is not worth a quest you cannot repeat until Nightmare.</li>
        <li>Do not spend it on a superior base if the cube could have done the job. Save the quest for the base whose socket count you cannot afford to gamble on.</li>
      </ul>

      <h2>Item level decides the sockets</h2>
      <p>A base found early in Normal cannot hold the sockets a base of the same name found in Hell can. The game caps sockets by the item's level, which comes from where it dropped — not from your character level. A Crystal Sword from Act II Normal caps at three sockets; one from late Nightmare or Hell can reach four, five or six.</p>
      <p>This is why the standard advice is to farm <strong>Nightmare</strong> for four-socket sword bases and to look for a Monarch in Hell. If Larzuk gives you three sockets where you needed four, the base was too low level, not the quest.</p>

      <h2>The cube recipe rolls, Larzuk does not</h2>
      <p>The Horadric Cube can add sockets to a normal, unsocketed base. It cannot touch superior items or anything with sockets already in it. The result is a random number of sockets from one up to the base's maximum:</p>
      <ul>
        <li><strong>Weapon</strong> — Ral + Amn + perfect amethyst + a normal weapon.</li>
        <li><strong>Body armour</strong> — Tal + Thul + perfect topaz + normal body armour.</li>
        <li><strong>Helm</strong> — Ral + Thul + perfect sapphire + a normal helm.</li>
        <li><strong>Shield</strong> — Tal + Amn + perfect ruby + a normal shield.</li>
      </ul>
      <p>Use the cube when any socket count works, or when you can afford to reroll the base. Use Larzuk when you need the maximum and you only get one try.</p>

      <h2>What the site's runewords actually need</h2>
      <div class="table-wrap" tabindex="0"><table class="data">
        <thead><tr><th>Base</th><th>Runeword</th><th>Sockets</th><th>Strength</th></tr></thead>
        <tbody>
          <tr><td class="strong">Crystal Sword or Broad Sword</td><td>Spirit</td><td>4</td><td>25–48</td></tr>
          <tr><td class="strong">Monarch</td><td>Spirit (shield)</td><td>4</td><td>156</td></tr>
          <tr><td class="strong">Polearm (any 4-socket)</td><td>Insight, on the mercenary</td><td>4</td><td>Mercenary only</td></tr>
          <tr><td class="strong">Phase Blade or Berserker Axe</td><td>Grief</td><td>5</td><td>25–138</td></tr>
          <tr><td class="strong">Mage Plate or Dusk Shroud</td><td>Enigma, Treachery, Smoke</td><td>3</td><td>55–77</td></tr>
          <tr><td class="strong">Any 5-socket weapon</td><td>Call to Arms</td><td>5</td><td>Base-dependent</td></tr>
        </tbody>
      </table></div>

      <h2>Strength is the real tax</h2>
      <p>The Monarch is the famous case: 156 Strength for a four-socket shield. A caster who puts 156 points into Strength has 156 fewer points of life and mana, so the shield is a real decision, not a free upgrade. A Spirit in a Crystal Sword has no such cost and gives most of the same bonuses.</p>
      <p>Elite bases look better and cost more. A Phase Blade is fast and light for its damage, but a Berserker Axe asks for far more Strength and Dexterity. Before you commit runes, check the requirement numbers on the exact base, not on the item type. A runeword you cannot wear is worse than the runes in your stash.</p>

      <h2>What to keep in the stash</h2>
      <ul>
        <li>One spare four-socket Crystal Sword. It is the default Spirit base for every caster you will make.</li>
        <li>Any white Monarch you pass. Larzuk turns it into a Spirit shield; the cube can too, with luck.</li>
        <li>White Phase Blades and Berserker Axes for Grief, once you own the runes.</li>
        <li>Three-socket Mage Plates and Dusk Shrouds — low Strength, and every body runeword wants one.</li>
        <li>A white polearm for Insight. Four sockets, and the mercenary wears the Strength requirement for you.</li>
        <li>Perfect gems for the cube recipes. An amethyst, topaz, sapphire and ruby are the cost of a socket roll.</li>
      </ul>
      <p>If you want the runeword list with its runes and bases in one place, the <a href="metrics.html#runewords">runeword table</a> has it. For the order to make them in, read <a href="guide.html?g=ladder-runewords">the ladder-start shortlist</a>.</p>
    `
  },
  {
    id: "gems-jewels-charms",
    published: "2026-12-09",
    updated: "2026-12-09",
    title: "Gems, jewels and charms worth a slot",
    category: "Gear",
    readTime: 6,
    summary: "Which perfect gems and jewels are worth a socket, how the gem upgrade ladder works, and the charm stats that earn inventory space.",
    body: `
      <p>Every character ends up with a stash full of gems, jewels and charms, and most of it is junk. The difference between a good inventory and a bad one is knowing which six things are worth keeping and which forty are not.</p>
      <h2>What each perfect gem does</h2>
      <p>Gems have three uses: socketed into gear, cubed into higher qualities, and consumed by crafting recipes. The socket effect changes with the item type, so the same gem is a different item in a helm and in a shield.</p>
      <div class="table-wrap" tabindex="0"><table class="data">
        <thead><tr><th>Gem</th><th>In a helm or body armour</th><th>In a shield</th></tr></thead>
        <tbody>
          <tr><td class="strong">Ruby</td><td>+life</td><td>+fire resistance</td></tr>
          <tr><td class="strong">Sapphire</td><td>+mana</td><td>+cold resistance</td></tr>
          <tr><td class="strong">Topaz</td><td>+% magic find</td><td>+lightning resistance</td></tr>
          <tr><td class="strong">Emerald</td><td>+Dexterity</td><td>+poison resistance</td></tr>
          <tr><td class="strong">Amethyst</td><td>+Strength</td><td>+defence</td></tr>
          <tr><td class="strong">Diamond</td><td>+attack rating</td><td>+all resistances</td></tr>
          <tr><td class="strong">Skull</td><td>life and mana regeneration</td><td>damage reduction and damage returned to attackers</td></tr>
        </tbody>
      </table></div>
      <p>In a weapon the same gems add elemental damage, attack rating or life and mana leech. That is why perfect rubies and topazes disappear from your stash: people socket them into weapons while levelling and never take them out.</p>

      <h2>The upgrade ladder</h2>
      <p>Three gems of one quality cube into one gem of the next quality: three chipped make one flawed, three flawed make one normal, and so on up to flawless. Three flawless gems make one perfect gem of the same type.</p>
      <ul>
        <li>Chipped and flawed gems exist to be upgraded. Do not socket them past Act I.</li>
        <li>Perfect gems are the ones the good recipes want, and the ones worth a socket.</li>
        <li>Keep a separate pile of perfect amethysts, topazes, sapphires and rubies for the socket recipes from <a href="guide.html?g=bases-and-sockets">the bases guide</a>.</li>
      </ul>
      <p>The numbers each perfect gem gives in a weapon, a helm or armour and a shield are in <a href="guide.html?g=gemstones">the gemstone guide</a>.</p>

      <h2>Jewels: the good, the bad and the socket filler</h2>
      <p>A jewel is a one-socket item. Most of them are worse than a perfect gem, but a few are better than anything else in the game for a specific build.</p>
      <ul>
        <li><strong>Increased attack speed jewels</strong> — the single most valuable jewel type. A 15% IAS jewel with a resistance or a damage roll is worth saving even before you have a use for it.</li>
        <li><strong>+maximum damage and attack rating</strong> — the melee and bow filler. Small numbers, but they multiply with everything else.</li>
        <li><strong>Resistance jewels</strong> — the cheap fix when a build is 20% short of a cap.</li>
        <li><strong>+% enhanced damage jewels</strong> — worth a socket in a weapon-only build, but do not put one in an item you will outgrow.</li>
      </ul>
      <p>A socketed jewel is spent. If you are not sure the item will survive the next act, use a gem instead. The cube can empty a socketed item with a Hel rune and a Scroll of Town Portal, but it destroys the jewel or gem inside.</p>

      <h2>Charms: three slots, six rules</h2>
      <p>Charms cost inventory space, so every one has to pay for itself. The rules of thumb that survive contact with Hell:</p>
      <ul>
        <li><strong>Small charms</strong> — 5% faster hit recovery, single resistances, +life, +% magic find. A small charm with two of those is a keeper.</li>
        <li><strong>Grand charms</strong> — +1 to a skill tree, or +maximum damage and attack rating. A skill grand charm is worth two or three small charms for a caster.</li>
        <li><strong>Large charms</strong> — the awkward middle. Most of them lose to a small charm plus the space they take.</li>
        <li><strong>Resistances first</strong> — in Hell, the charm that fixes a negative resistance is worth more than the charm with the bigger damage number.</li>
        <li><strong>No charm is worth a death</strong> — if the inventory is full of charms and you have nowhere to put a drop, you are carrying too many.</li>
      </ul>

      <h2>The two unique charms and the sunder</h2>
      <p>Two charms are unique items, not random drops, and a character can wear one of each:</p>
      <ul>
        <li><strong>Annihilus</strong> — a small charm from the Diablo Clone: +1 to all skills, attributes, all resistances and experience. Every character wants one, and it fits in a single slot.</li>
        <li><strong>Hellfire Torch</strong> — a large charm from Uber Tristram: +3 to one class's skills, attributes and all resistances. It only works for that class.</li>
      </ul>
      <p>A sunder charm is a grand charm, and only one sunder can be equipped at a time. It also carries a real penalty to your own resistance or defence, so it is not a free slot. Read <a href="guide.html?g=sunders">the sunder guide</a> before you build around one, and <a href="guide.html?g=ubers">the Uber guide</a> before you go looking for a torch.</p>
      <p>Gheed's Fortune is the third unique charm worth naming: a grand charm with magic find, extra gold and cheaper vendor prices. It does not stack with a second copy, so one is enough for the whole account.</p>
    `
  },
  {
    id: "diablo-clone",
    published: "2026-12-09",
    updated: "2026-12-09",
    title: "Diablo Clone and the Annihilus",
    category: "Endgame",
    readTime: 5,
    summary: "How the world event starts, where the clone appears, what the Annihilus gives you, and whether a solo player should chase it before a torch.",
    body: `
      <p>The Diablo Clone is the world event version of Diablo, and the only monster that drops the Annihilus. He is not Uber Tristram and he is not the Act IV boss: he has far more health, several attacks the story fight never uses, and a spawn rule that lets you choose the ground.</p>
      <h2>How the event starts</h2>
      <p>The trigger is the Stone of Jordan, sold to any vendor. Online, the sale is counted across the whole server: one counter per region and per game type — Classic or expansion, ladder or non-ladder, softcore or hardcore — and, since the Warlock expansion, one per era. Somewhere between 75 and 125 rings have to be sold before the clone walks. Only a Hell game can receive him, so rings sold in Normal or Nightmare still count but the clone waits. Progress goes through six stages and the game tells you which one you are on, so a walk is a server event that other players start.</p>
      <p>Offline is different, and better for a solo player: <strong>selling one Stone of Jordan to a vendor in a Hell game spawns the clone in that game</strong>. There is no counter to wait for and no other player involved. The ring is the whole cost, and each ring you sell buys one fight.</p>
      <p>That is the honest trade for solo self-found: the Annihilus is not gated behind a group, it is gated behind one very rare ring.</p>

      <h2>Where he appears</h2>
      <p>The clone does not spawn at a fixed place. He takes the place of the <strong>next super unique monster you meet</strong>, so you pick the battlefield by picking which one you walk up to. Common choices:</p>
      <ul>
        <li><strong>Rakanishu</strong> in the Stony Field — close to town, open ground, easy to reset.</li>
        <li><strong>Eldritch the Rectifier</strong> in the Frigid Highlands — next to the waypoint, so no walk.</li>
        <li><strong>Pindleskin</strong> outside Nihlathak's Temple — a short, flat arena.</li>
      </ul>
      <p>Pick a super unique with room to move and no other monsters packed around it. Fighting the clone inside a crowd is how the fight goes wrong.</p>

      <h2>What he does</h2>
      <p>Expect a fire nova, a lightning beam, a cold touch, a fire wall, Armageddon-style fire from the sky, Bone Prison and a charge. The damage is mixed, and it arrives from range and from underneath you at the same time. He also regenerates, which is why Prevent Monster Heal is worth a weapon swap.</p>
      <ul>
        <li><strong>Overstack fire and lightning resistance.</strong> Those are the two that kill people.</li>
        <li><strong>Prevent Monster Heal</strong> on a hit, or poison and open wounds to keep the regeneration down.</li>
        <li><strong>Crushing Blow</strong> shortens a very long health bar.</li>
        <li><strong>Life leech or Life Tap</strong> keeps you standing through the nova cycles.</li>
        <li><strong>Cannot Be Frozen</strong>, because a cold touch into a slow is a death sentence.</li>
      </ul>
      <p>A mercenary helps but does not carry the fight. The clone kills mercenaries quickly, and a dead mercenary is a damage loss at the worst moment. Plan to fight him yourself.</p>

      <h2>What he drops</h2>
      <p>The Annihilus, a unique small charm. It gives +1 to all skills, +10 to +20 to all attributes, +10 to +20 to all resistances and +5 to +10% to experience gained. The roll matters — a low Annihilus is still better than no Annihilus — but the skills and experience are the reason it goes on every character you own.</p>

      <h2>Anni or torch first?</h2>
      <div class="table-wrap" tabindex="0"><table class="data">
        <thead><tr><th>Compare</th><th>Annihilus</th><th>Hellfire Torch</th></tr></thead>
        <tbody>
          <tr><td class="strong">From</td><td>Diablo Clone</td><td>Uber Tristram</td></tr>
          <tr><td class="strong">Skills</td><td>+1 to all skills</td><td>+3 to one class</td></tr>
          <tr><td class="strong">Attributes and resistances</td><td>+10–20 each</td><td>+10–20 each</td></tr>
          <tr><td class="strong">Experience</td><td>+5–10%</td><td>None</td></tr>
          <tr><td class="strong">Who can use it</td><td>Any class</td><td>Only the matching class</td></tr>
          <tr><td class="strong">What it costs</td><td>One Stone of Jordan, offline</td><td>Nine keys, three organs and a boss fight</td></tr>
        </tbody>
      </table></div>
      <p>For a single self-found character, the torch is the bigger upgrade: +3 skills beats +1. The Annihilus is the better account item, because every character can wear it. If you only have the gear for one of the two fights, do the one your build can actually finish.</p>
      <p>The clone is a damage race with a long health bar. A character that cannot kill Hell Diablo in a reasonable time will not finish this fight before the potions run out. If that is where you are, go back to <a href="guide.html?g=ubers">the Uber guide</a> and build toward a torch first — the same gear check serves both fights.</p>
    `
  },
  {
    id: "numbers",
    published: "2026-12-10",
    updated: "2026-12-12",
    title: "Numbers, and the patch they were checked on",
    category: "Mechanics",
    readTime: 7,
    summary: "The patch-sensitive numbers this site relies on — resistance penalties, Terror Zone caps, sunder values — each with the patch and the source it was checked against.",
    body: `
      <p>Every number on this site can go stale. A patch halves a timer, moves a cap or changes what a charm does, and a guide that keeps the old figure costs you an evening. This page holds the ones that change, in one place, with the patch each was checked against.</p>
      <p>Everything below was checked against <strong>patch 3.4</strong>, released on 9 November 2026, which was the live patch when this page was written. Where a value changed in an earlier patch, the row names that patch as well, so you can tell a stale guide from a current one.</p>

      <h2>Difficulty and resistance</h2>
      <div class="table-wrap" tabindex="0"><table class="data">
        <thead><tr><th>Number</th><th>Value</th><th>Checked against</th></tr></thead>
        <tbody>
          <tr><td class="strong">Resistance penalty, Normal</td><td>0%</td><td>3.4 · unchanged since 2.5</td></tr>
          <tr><td class="strong">Resistance penalty, Nightmare</td><td>−40%</td><td>3.4 · unchanged since 2.5</td></tr>
          <tr><td class="strong">Resistance penalty, Hell</td><td>−100%</td><td>3.4 · unchanged since 2.5</td></tr>
          <tr><td class="strong">Maximum resistance</td><td>75% by default, up to 95% from gear and skills</td><td>3.4</td></tr>
          <tr><td class="strong">Physical damage reduction</td><td>capped at 50%</td><td>3.4</td></tr>
          <tr><td class="strong">Immunity</td><td>any resistance over 100%</td><td>3.4</td></tr>
        </tbody>
      </table></div>
      <p>Each difficulty states its own penalty and does not add to the one before it: normal has none, Nightmare takes 40, and Hell's penalty is −100% in total, not Nightmare's 40 plus another 100. A character showing the 75% cap in Nightmare therefore carries 115 raw resistance and enters Hell at +15%. That is why the <a href="guide.html?g=hardcore">hardcore guide</a> treats the first Hell session as a gear check.</p>

      <h2>Terror Zones</h2>
      <div class="table-wrap" tabindex="0"><table class="data">
        <thead><tr><th>Number</th><th>Value</th><th>Checked against</th></tr></thead>
        <tbody>
          <tr id="tz-rotation"><td class="strong">Rotation</td><td>every 30 minutes</td><td>3.0 changed it from every hour</td></tr>
          <tr><td class="strong">Monster level, normal</td><td>the creating character's level +2</td><td>3.4</td></tr>
          <tr><td class="strong">Monster level, champions</td><td>+4</td><td>3.4</td></tr>
          <tr><td class="strong">Monster level, uniques</td><td>+5</td><td>3.4</td></tr>
          <tr><td class="strong">Cap, Normal</td><td>45 / 47 / 48</td><td>3.4</td></tr>
          <tr><td class="strong">Cap, Nightmare</td><td>71 / 73 / 74</td><td>3.4</td></tr>
          <tr id="tz-cap-hell"><td class="strong">Cap, Hell</td><td>96 / 98 / 99</td><td>3.4</td></tr>
          <tr><td class="strong">Unlock</td><td>the Baal kill in that difficulty, per character</td><td>3.4</td></tr>
          <tr><td class="strong">Offline and online</td><td>two separate schedules</td><td>2.6 added offline zones</td></tr>
        </tbody>
      </table></div>
      <p>The rotation figure is the one that catches out old guides. It was hourly from 2.5 until the Reign of the Warlock expansion, and it has been thirty minutes since. A guide that says an hour is not wrong about the past — it is wrong about now. The <a href="guide.html?g=terror-zones">Terror Zone guide</a> covers what to do with the timer.</p>

      <h2>Sunder charms</h2>
      <div class="table-wrap" tabindex="0"><table class="data">
        <thead><tr><th>Number</th><th>Value</th><th>Checked against</th></tr></thead>
        <tbody>
          <tr id="sunder-floor"><td class="strong">Immune monster's resistance</td><td>set to 95%</td><td>3.4 · since 2.5</td></tr>
          <tr id="sunder-penalty"><td class="strong">Fire, cold, lightning and poison penalty</td><td>−70% to −90% resistance</td><td>3.4</td></tr>
          <tr><td class="strong">Magic penalty, Black Cleft</td><td>−45% to −65% resistance</td><td>3.4</td></tr>
          <tr><td class="strong">Physical penalty, Bone Break</td><td>+10% to +20% damage taken</td><td>3.4 · see the open question below</td></tr>
          <tr><td class="strong">Required character level</td><td>75</td><td>3.4</td></tr>
          <tr><td class="strong">Conviction and Lower Resist after a sunder</td><td>one fifth effectiveness</td><td>3.4 · since 2.5</td></tr>
          <tr><td class="strong">Cold Mastery after a sunder</td><td>one fifth effectiveness</td><td>player testing · no patch note found</td></tr>
          <tr id="sunder-who"><td class="strong">Who it works for</td><td>only the character wearing it: not the mercenary, summons, traps or party members</td><td>3.4 · since 2.5 · <a href="https://maxroll.gg/d2/resources/sundered-charms">Maxroll</a></td></tr>
          <tr><td class="strong">Where they drop</td><td>Hell Terror Zones, as Latent charms you upgrade; magic find counts since 3.2; minimum drop level 75 since 3.3</td><td>3.4</td></tr>
        </tbody>
      </table></div>
      <p>The 95% figure is the part people get wrong. A sunder does not remove immunity; it puts the monster at 95% resistance, and then your -% enemy resistance effects apply at their reduced effectiveness. The <a href="guide.html?g=sunders">sunder guide</a> explains the order.</p>

      <h2 id="gambling">Gambling</h2>
      <div class="table-wrap" tabindex="0"><table class="data">
        <thead><tr><th>Number</th><th>Value</th><th>Checked against</th></tr></thead>
        <tbody>
          <tr id="gamble-item-level"><td class="strong">Item level of a gambled item</td><td>your character level −5 to +4, floor 5</td><td>3.4 · unchanged since the base game</td></tr>
          <tr id="gamble-unique"><td class="strong">Unique</td><td>1 in 2,000 (0.05%)</td><td>3.4 · unchanged since the base game</td></tr>
          <tr><td class="strong">Set item</td><td>1 in 1,000 (0.10%)</td><td>3.4 · unchanged since the base game</td></tr>
          <tr><td class="strong">Rare</td><td>1 in 10 (10%)</td><td>3.4 · unchanged since the base game</td></tr>
          <tr><td class="strong">Magic</td><td>89.85%: the rest</td><td>3.4 · unchanged since the base game</td></tr>
          <tr id="gamble-mf"><td class="strong">Magic find's effect</td><td>none</td><td>3.4</td></tr>
          <tr><td class="strong">Player count, act and difficulty</td><td>no effect; only the character's level counts</td><td>3.4</td></tr>
          <tr><td class="strong">Exceptional or elite result</td><td>revealed only after you buy, and only once the item level reaches that version's level; a diadem's is 85, so from character level 81</td><td>3.4</td></tr>
        </tbody>
      </table></div>
      <p>Gambling is the one place where magic find is worse than useless: it does nothing at all. The figures above come from Blizzard's old Arreat Summit page, which is offline and linked here as an Internet Archive copy, and no patch note since has moved them. The <a href="guide.html?g=gambling">gambling guide</a> says what to spend the gold on and what to leave alone.</p>

      <h2 id="mercenary-rules">Mercenaries</h2>
      <div class="table-wrap" tabindex="0"><table class="data">
        <thead><tr><th>Rule</th><th>Value</th><th>Checked against</th></tr></thead>
        <tbody>
          <tr><td class="strong">Act II hire menu, Normal</td><td>Prayer, Defiance or Blessed Aim</td><td>3.4 · unchanged since 2.4</td></tr>
          <tr><td class="strong">Act II hire menu, Nightmare and Hell</td><td>all six: the three above plus Thorns, Holy Freeze and Might</td><td>3.4 · since 2.4</td></tr>
          <tr><td class="strong">A hireling's level</td><td>offered at your level since 2.4, then gains levels with you, up to 98</td><td>3.4 · since 2.4</td></tr>
          <tr><td class="strong">A hireling's mana</td><td>none: its skills cost it nothing</td><td>3.4</td></tr>
          <tr><td class="strong">Mercenaries per act</td><td>four, one for each act except Act IV</td><td>3.4</td></tr>
        </tbody>
      </table></div>
      <p>The aura rule is the one old guides get wrong, because it changed after most of them were written. <a href="https://d2runewizard.com/mercenaries">D2Runewizard's mercenary page</a> states it in a sentence: Patch 2.4 opened Nightmare and Hell up to all six auras, so Might, Holy Freeze and Thorns no longer have to be hired in Nightmare specifically. Blizzard's <a href="https://news.blizzard.com/en-us/article/23788293/diablo-ii-resurrected-patch-2-4-ladder-now-live">2.4 notes</a> say the same: Nightmare and Hell difficulty now have all 6 different aura types available from the Hire menu, instead of separating them out by 3 per difficulty. The <a href="guide.html?g=mercenaries">mercenary guide</a> carries every version's skills and the hireling recommended for each build.</p>

      <h2 id="ladder-rules">Ladder and item versions</h2>
      <div class="table-wrap" tabindex="0"><table class="data">
        <thead><tr><th>Rule</th><th>Value</th><th>Checked against</th></tr></thead>
        <tbody>
          <tr><td class="strong">Eight recipes, base game</td><td>Mania, Hysteria, Metamorphosis, Ground, Temper, Hearth, Cure and Bulwark are Ladder only</td><td>3.4</td></tr>
          <tr><td class="strong">The same eight, with Reign of the Warlock</td><td>Ladder and Non-Ladder both; owning the expansion lifts the lock</td><td>3.4</td></tr>
          <tr><td class="strong">Freed from Ladder in 3.3</td><td>every other recipe in the runeword table</td><td>3.3</td></tr>
          <tr><td class="strong">Mosaic</td><td>Non-Ladder only; it cannot be made on Ladder</td><td>3.4</td></tr>
          <tr><td class="strong">Eternity's 3.4 version</td><td>Ladder and offline only; a Non-Ladder copy keeps the old numbers</td><td>3.4</td></tr>
        </tbody>
      </table></div>
      <p><strong>Sources disagree about those eight, so this page names both.</strong> This site quotes the trackers that separate the two game versions. <a href="https://d2runewizard.com/ladder">D2Runewizard's ladder list</a> marks all eight Ladder only under Diablo II: Resurrected, and Ladder and Non-Ladder under Reign of the Warlock, and its summary puts the same rule in a sentence: Ladder-only &ldquo;but craftable in Non-Ladder if you own Reign of the Warlock&rdquo;. <a href="https://diablo2.io/runewords">diablo2.io</a> writes it on each recipe the same way: still Ladder only in the base game, and able to be made in Non-Ladder on Reign of the Warlock.</p>
      <p>Two other readings of the same patch are in circulation. Season 15 write-ups such as <a href="https://diablofilter.com/news/ladder-season-15-arrives-with-patch-3-3">DiabloFilter</a> say the eight runewords moved to Non-Ladder and stop there, which holds only if you own the expansion. <a href="https://d2rwiki.com/guides/season-15-patch-notes">D2R Wiki</a> says they stay Ladder-exclusive with no exception, which holds only if you do not. Blizzard's own <a href="https://news.blizzard.com/en-us/article/24296140/diablo-ii-resurrected-ladder-season-15-has-concluded">3.3 notes</a> do not settle it: one paragraph lists the eight under previous Ladder-only items that become available in Non-Ladder, and the next line says items that were changed are Ladder only.</p>
      <p>What this means at the keyboard: on the base game, plan a Ladder character for any of the eight. With the expansion, a Non-Ladder character can make them too. Check the recipe in your own game before you spend the runes — that is one click and it settles the question for your copy.</p>
      <p>Ladder status is the second thing that goes stale: a recipe is craftable somewhere, but the season decides where. The <a href="metrics.html#runewords">runeword table</a> tags the two recipes whose status this site states, and leaves every other row to the rule above.</p>

      <h2>Items a patch rebuilt</h2>
      <p>Patch 3.4 rebuilt twenty items, and only for Ladder and offline play: eighteen uniques, the Isenhart's Armory set and the Eternity runeword. An online non-ladder copy keeps the old numbers, so an item's version depends on where you play.</p>
      <p>This site lists one of those twenty. The Eternity row in the <a href="metrics.html#runewords">runeword table</a> now carries the 3.4 version: melee and missile bases, 300–390% enhanced damage, +30% attack speed and +5 Revive. None of the other nineteen is listed as a stat table, so none of their figures is printed here to go stale.</p>

      <h2>What this page does not cover</h2>
      <p>Breakpoints and rune recipes are not here. They change slowly and each page states its own date, so the guide that uses a number also carries it. No patch note I found between 3.0 and 3.4 changes a breakpoint table or a runeword recipe. If you find one that does, the guide that quotes it is the page that needs the edit.</p>

      <h2>Two numbers still open</h2>
      <ul>
        <li><strong>Bone Break's upper bound.</strong> Blizzard's 2.5 notes say physical damage taken increases by 10% to 30%. The live item rolls 10% to 20%, and no patch note explains the difference. This site quotes the item: 10% to 20%. Plan for 20% and you cannot be caught short.</li>
        <li><strong>Whether the original charms still drop.</strong> The classic rule was champions, uniques, super uniques and bosses in Hell Terror Zones. Since 3.0 the charm that drops is the Latent version, and 3.2 let magic find bring one from any monster. Sources still disagree about the originals in the Reign of the Warlock era, so treat a Latent charm as the reliable source and do not plan a run around a specific boss drop.</li>
      </ul>

      <h2 id="summit-offline">Where the classic recipes come from</h2>
      <p>The Arreat Summit, Blizzard's old Diablo II reference site, is offline. The name <code>classic.battle.net</code> still sits in the domain records, but it points at a CloudFront address that is gone, so no browser can open it. Checked 12 December 2026.</p>
      <p>That site held the three runeword lists this site quotes for the classic recipes. The runeword table now sends each one to an <a href="https://web.archive.org/">Internet Archive</a> copy of the same page: original, 1.10 and 1.11. The copies were taken in October 2026, while the site was still up. The recipes do not change with the link, because the pages are the ones the table already quoted. Every row whose source ends in “(archive)” reads the same as before.</p>
      <p>For a list that is live, <a href="https://diablo2.io/runewords">diablo2.io's runeword list</a> marks every recipe with the patch it arrived in — “Original Runeword”, “Patch 1.10 Runeword”, “Patch 1.11 Runeword” — which is the same split the three Summit pages used. The table keeps the Summit's patch on each row, and that list is the cross-check for it. A wiki also keeps the split, but its pages refuse this site's source check, so it is not linked here.</p>

      <h2>Rows with no source link</h2>
      <p>Every other guarded number on this site names a page a reader can open. One does not, and this page says so instead of leaving it resting on nothing.</p>
      <ul>
        <li><strong>Which recipes the 3.3 rollover freed.</strong> The <a href="guide.html?g=patch-history">patch history</a> says the change kept eight recipes Ladder only and freed the rest. Blizzard's 3.3 notes put those eight both ways: one paragraph lists them as items that become available in Non-Ladder, and the next line calls items that were changed Ladder only. The trackers split on whether the expansion lifts the lock. No single link settles it, so the <a href="#ladder-rules">ladder section above</a> names both readings and quotes the trackers that separate the two game versions. A later note that settles it removes this row.</li>
      </ul>

      <h2>Sources</h2>
      <ul>
        <li><a href="https://news.blizzard.com/en-us/article/23827590/diablo-ii-resurrected-ladder-season-two-has-concluded">Blizzard: Ladder Season Two</a> — Terror Zones, the level cap table and the six sunder charms.</li>
        <li><a href="https://news.blizzard.com/en-us/article/24243863/rain-annihilation-in-reign-of-the-warlock">Blizzard: Reign of the Warlock</a> — "changing every 30 minutes rather than every hour".</li>
        <li><a href="https://news.blizzard.com/en-us/article/24296140/diablo-ii-resurrected-ladder-season-15-coming-soon">Blizzard: Season 15 notes (3.3)</a> — the Latent sunder minimum drop level and the magic find rules.</li>
        <li><a href="https://news.blizzard.com/en-us/article/24316567/diablo-ii-resurrected-ladder-season-16">Blizzard: Season 16 notes (3.4)</a> — the twenty rebuilt items and the Eternity change.</li>
        <li><a href="https://maxroll.gg/d2/resources/damage-reductions">Maxroll: damage reductions</a> — the resistance penalties, the 75% cap and the 95% ceiling.</li>
        <li><a href="https://d2runewizard.com/ladder">D2Runewizard: Ladder-only list</a> — "cannot be made on Ladder at all", for Mosaic, and the eight recipes the expansion frees.</li>
        <li><a href="https://d2runewizard.com/mercenaries">D2Runewizard: Mercenaries</a> — the four hirelings, every version's skills, and the aura list by difficulty.</li>
        <li><a href="https://news.blizzard.com/en-us/article/23788293/diablo-ii-resurrected-patch-2-4-ladder-now-live">Blizzard: patch 2.4 notes</a> — "Nightmare and Hell difficulty now have all 6 different aura types available from the Hire menu".</li>
        <li><a href="https://diablo2.io/runewords">diablo2.io: runeword list</a> — "Patch 1.11 Runeword", the patch each recipe arrived in, which cross-checks the three offline classic lists, and the eleven recipes added after 1.11.</li>
        <li><a href="https://web.archive.org/web/20261106020712/https://classic.battle.net/diablo2exp/basics/gambling.shtml">Arreat Summit: Gambling (archive)</a> — "1 in 2,000 (0.05%)", "−5 through +4 levels", and "No." to whether magic find helps.</li>
        <li><a href="https://github.com/blizzhackers/d2data">Blizzhackers d2data</a> — the game's own tables, which is where the item list and the Holy Grail list come from.</li>
      </ul>
      <p>If a number here disagrees with the game in front of you, the game is right. <a href="https://github.com/adambeltz2/diablo-2/issues">Open an issue on the site's tracker</a> and I will change this page.</p>
    `
  },
  {
    id: "terror-zones",
    published: "2026-12-09",
    updated: "2026-12-11",
    title: "Terror Zones: the rotation, the levels, the sunders",
    category: "Farming",
    readTime: 7,
    summary: "How to unlock a Terror Zone, how the timer moves it, what the raised monster level does to drops and experience, and where the sunder charms come from.",
    body: `
      <p>A Terror Zone is one area of the game, chosen by the game, where every monster is pushed up to the level of a high-level character. The monsters keep their types and their attacks. They gain levels, so they pay more experience and they can roll better loot. It is the reason a finished solo character stops running the same boss and starts running whatever the timer gives.</p>

      <h2>How you unlock one</h2>
      <p>Terror Zones are per character and per difficulty. Beat Baal in that difficulty with that character, and that difficulty's Terror Zones turn on. Normal, Nightmare and Hell each unlock on their own. Classic characters and Classic games never get them.</p>
      <ul>
        <li>The unlock is the Baal kill, not the level. A level 80 character who has not finished Nightmare has no Nightmare Terror Zones.</li>
        <li>In offline play the option is a tick box in the Game Creation settings. The setting in the pause menu only decides whether the zones are drawn on the map.</li>
        <li>A Terror Zone is never forced on you. A game played with the option off is the game you had before they existed.</li>
      </ul>

      <h2>The timer</h2>
      <p>The zone changes on a timer, and you do not choose it. Since the Warlock expansion the rotation is <a href="guide.html?g=numbers#tz-rotation"><strong>thirty minutes</strong></a>; from patch 2.5, when Terror Zones arrived, until then it was an hour. That is the design: the farm moves, and you either follow it or run something else until it moves back.</p>
      <ul>
        <li>Level a character inside the zone every time it changes. A zone you clear in five minutes is worth more than one you clear in fifteen.</li>
        <li>Watch the clock, not the map. Starting a long zone with two minutes left on it wastes the walk.</li>
        <li>The timer keeps running while you sit in town, so plan the next game around the next zone.</li>
      </ul>

      <h2>The level the monsters get</h2>
      <p>The rule is two levels above the character who created the game, up to the cap for the difficulty. Solo, the creator is you, so it is your own level — which is why many guides simply say "your level". It never drops below the level the area already had, so a level 85 area is never made worse. Normal monsters stop at the cap, and champions and uniques go a little past it.</p>
      <div class="table-wrap" tabindex="0"><table class="data">
        <thead><tr><th>Difficulty</th><th>Normal monsters</th><th>Champions</th><th>Uniques</th></tr></thead>
        <tbody>
          <tr><td class="strong">Normal</td><td>45</td><td>47</td><td>48</td></tr>
          <tr><td class="strong">Nightmare</td><td>71</td><td>73</td><td>74</td></tr>
          <tr><td class="strong">Hell</td><td>96</td><td>98</td><td>99</td></tr>
        </tbody>
      </table></div>
      <p>Read the table as a ceiling, not a promise. A level 82 character in a Hell Terror Zone meets level 84 monsters; a level 95 character meets 96, which is the cap. Blizzard sets the base from the character who made the game, so the zone does not drop to the level of whoever walks in later.</p>

      <h2>What the raised level buys you</h2>
      <p>Monster level decides both the treasure class a monster can roll and the experience it pays. Because Terror Zone monsters sit near your own level, the penalty for killing monsters far below you does not apply, and the experience stays at close to full value. That is why the last levels of a run are spent in Terror Zones instead of on a boss.</p>
      <p>The same level is what lifts the drop table. A monster in a Hell Terror Zone at level 96 can roll items that the same monster type could never roll in its home area. You are not farming a different monster; you are farming the same monster with a better roll.</p>

      <h2>Sunder charms</h2>
      <p>Sunder charms drop in Hell Terror Zones only, from champions, uniques, super uniques and bosses, and they need character level 75 to equip. A Terror Zone in Normal or Nightmare pays experience and nothing else, which is worth knowing before you spend an evening there looking for a charm.</p>
      <p>Every value on this page, and the patch it was checked against, is in <a href="guide.html?g=numbers">the numbers page</a>. Read <a href="guide.html?g=sunders">the sunder charm guide</a> before you wear one. Each charm cuts your own resistance to the damage type it breaks, and no amount of clear speed is worth a death to a cold wave you did not see coming.</p>

      <h2>Which zone to run</h2>
      <ul>
        <li><strong>Clear speed first.</strong> A zone your build clears in four minutes beats the famous one you clear in twelve.</li>
        <li><strong>Level 85 areas gain the most.</strong> Their monsters already start high, and the cap is the same 96 for every zone. The <a href="metrics.html#areas">area table</a> lists them with their waypoints.</li>
        <li><strong>Then density.</strong> Open areas with packs close together pay better than a long corridor with one elite at the end.</li>
        <li><strong>Then immunity.</strong> A sunder charm, a second damage type or a mercenary that can kill — pick one before you enter a zone built on the damage type you lack.</li>
      </ul>
      <p>When the timer lands somewhere your character cannot clear — corridor archers against a melee build, or a zone built on the damage type you do not have — do not force it. Run a level 85 area, farm keys, or wait. The zone comes back around.</p>

      <h2>The solo checklist</h2>
      <ul>
        <li>Baal dead in the difficulty you want to farm, with the character doing the farming.</li>
        <li>Resistances positive in Hell before the first pull. A Terror Zone monster hits harder than the area did.</li>
        <li>Level 75 for a sunder charm, and the resistances to survive its penalty.</li>
        <li>A way out: a movement skill, a town portal at the entrance, or both.</li>
        <li>A stash tab that stays empty, so a death costs the character and not the account.</li>
      </ul>
      <p>Builds that clear a rotating zone without help: the <a href="build.html?b=javazon">Javazon</a>, the <a href="build.html?b=summoner">Summoner</a>, the <a href="build.html?b=blizzard">Blizzard sorceress</a> and the <a href="build.html?b=trapper">Trapper</a>. For the runes a zone pays, read the <a href="guide.html?g=rune-farming">rune farming guide</a>. For a character that can lose everything, read <a href="guide.html?g=hardcore">the hardcore guide</a>.</p>
    `
  },
  {
    id: "hardcore",
    published: "2026-12-09",
    updated: "2026-12-11",
    title: "Hardcore: one death, no exceptions",
    category: "Solo play",
    readTime: 8,
    summary: "What a hardcore death takes from you, what never crosses between hardcore and softcore, and the habits that carry a solo character through Hell.",
    body: `
      <p>Hardcore is the same game with one rule changed: a dead character stays dead. Everything else — the zones, the drops, the ladder, the shared stash — works as it does on softcore, which is exactly why the mode is worth playing. The risk is not a stat penalty. It is the run.</p>

      <h2>What a death takes</h2>
      <p>A hardcore character that dies cannot be played again. It stays on the character list as a ghost, with its name and its final level, and nothing brings it back. Blizzard does not restore hardcore characters.</p>
      <ul>
        <li><strong>The character, its level and its skill points.</strong> All of it goes at once.</li>
        <li><strong>Everything it was wearing and carrying.</strong> Equipped gear stays on the corpse. Another player in the same game can loot the body if you allow it in the party menu; solo, there is nobody to do that, so treat the body as gone.</li>
        <li><strong>The personal stash.</strong> It belongs to the character.</li>
        <li><strong>The shared stash survives.</strong> That is the one place a death does not reach. Anything you care about belongs there before the fight, not after it.</li>
      </ul>

      <h2>Nothing crosses the line</h2>
      <ul>
        <li>Hardcore and softcore characters never play together. They are separate games, separate ladders and separate shared stashes.</li>
        <li>The mode is chosen when the character is made and cannot be changed. A softcore character cannot become hardcore, and a hardcore character cannot be retired to softcore.</li>
        <li>At the end of a ladder season, hardcore ladder characters move to hardcore non-ladder. They never land in softcore.</li>
        <li>The shared-stash tabs from a season become withdraw-only, and they are overwritten at the end of the next season. Take what you want out of them.</li>
      </ul>

      <h2>Build for the walk home</h2>
      <p>The builds on this site are written for softcore damage first. On hardcore, three things move ahead of damage in the order you spend gear on them.</p>
      <ul>
        <li><strong>Resistances.</strong> Hell's penalty is −100% in total, not added to Nightmare's −40%, so a character at the 75% cap in Nightmare enters Hell at +15%. That is the whole margin. Ancient's Pledge in a three-socket shield is still the cheapest fix in the game, and Smoke is the second.</li>
        <li><strong>A way out.</strong> Teleport, a movement skill, or a town portal cast at the door of every room. A character that cannot leave a bad pull is a character that dies to one.</li>
        <li><strong>Life, hit recovery and cannot be frozen.</strong> Rhyme and a decent life total turn one bad frame into a walk away.</li>
      </ul>
      <p>Avoid any plan that needs you to stand still in a pack before the gear is there. Melee and bow builds are not worse on hardcore, but they are later: the same build that clears Hell at 75 on softcore wants 80 and better resistances here.</p>

      <h2>The habits</h2>
      <ul>
        <li><strong>Portal first.</strong> Cast a town portal at the entrance of a room, then clear it. It costs a scroll and it is the whole difference between a scare and a funeral.</li>
        <li><strong>Clear towards your escape.</strong> Fight with the cleared ground behind you, not in front of you.</li>
        <li><strong>Never teleport blind.</strong> A Teleport into a room you have not seen is a coin toss with your character.</li>
        <li><strong>Read the pack before you swing.</strong> Extra fast, might and fanaticism on the same pack kills characters that out-gear it.</li>
        <li><strong>Leave the game when the fight is lost.</strong> Save and Exit keeps the character alive. This is a last resort, not a plan, and it should not be the only thing between you and a death.</li>
      </ul>

      <h2>Levelling without a net</h2>
      <p>The level bands matter more here, because being under-levelled is the most common cause of a death. Use the <a href="guide.html?g=difficulty-gates">difficulty gates</a>: leave Normal around 40 and Nightmare around 68, and be honest about the second number.</p>
      <ul>
        <li>In offline play, run a lower player count than you would on softcore. More monster life is more time in the pack.</li>
        <li>Farm where you can retreat: the Pit, the Ancient Tunnels and the Countess all let you back out of a bad room.</li>
        <li>Keep a second set of gear in the shared stash, so a death costs one character's kit and not the account's.</li>
      </ul>

      <h2>Terror Zones and sunder charms on hardcore</h2>
      <p>Both work exactly as they do on softcore: Terror Zones after Baal, per character and per difficulty, and sunder charms from Hell Terror Zones at level 75. The difference is the price of the sunder penalty. A charm sets an immune monster's resistance to 95%, and it takes 70–90% of your own resistance to that element with it. Overstack resistances before you wear one, and never wear one in a zone you have not cleared before. The <a href="guide.html?g=terror-zones">Terror Zone guide</a> has the rotations and the level caps.</p>

      <h2>What to play first</h2>
      <ul>
        <li><strong>Something that kills from a distance or behind a wall of bodies:</strong> the <a href="build.html?b=summoner">Summoner</a>, the <a href="build.html?b=trapper">Trapper</a>, the <a href="build.html?b=javazon">Javazon</a> and the <a href="build.html?b=blizzard">Blizzard sorceress</a> all give you time to see a pack before it reaches you.</li>
        <li><strong>Something with a shield and a heal:</strong> the <a href="build.html?b=hammerdin">Hammerdin</a> is slower to start and very hard to kill once it has resistances.</li>
        <li><strong>Melee and bow builds second.</strong> They are the builds that teach the game, and they are also the builds that die while learning it.</li>
      </ul>

      <h2>Offline insurance</h2>
      <p>Single-player hardcore exists, and its save files live on your disk. Copying the character folder before a session is possible. Treat that as insurance and not as part of the mode: if the death is the point, a backup is a softcore character with extra steps. The habits above are what the rest of this site assumes.</p>

      <h2>Before Hell, check these</h2>
      <ul>
        <li>Fire, cold and lightning resistance positive before the first Hell monster, ideally close to capped after the −100%.</li>
        <li>Level 75, so a sunder charm is an option and not a wasted drop.</li>
        <li>A town portal scroll on the belt, and a way to move out of a pack.</li>
        <li>Nothing you would miss in the personal stash.</li>
      </ul>
      <p>If you want the numbers behind the penalties, the <a href="metrics.html">metrics page</a> has them. If you want the order to do things in, start from the <a href="guide.html?g=difficulty-gates">difficulty gates</a>.</p>
    `
  },
  {
    id: "offline-and-online",
    published: "2026-12-11",
    updated: "2026-12-11",
    title: "Offline or Online: What Changes When You Play Alone",
    category: "Solo play",
    readTime: 5,
    summary: "Offline single player and solo play online are not the same game. What changes between them, what works better offline, and how to choose before you roll a character.",
    body: `
      <p>There are two ways to play Diablo II: Resurrected with nobody else in the game. <strong>Offline single player</strong> keeps your characters on your own device. <strong>Solo online</strong> means playing on the servers in games of your own, without trading. Both are solo self-found if you never trade, but they are not the same game. This page puts the differences in one place and links each one to the guide that explains it, so the rule is always one click from where it is sourced.</p>
      <h2>What changes</h2>
      <div class="table-wrap"><table class="data">
        <thead><tr><th scope="col">Thing</th><th scope="col">Offline single player</th><th scope="col">Solo online</th><th scope="col">Where it is explained</th></tr></thead>
        <tbody>
          <tr><td class="strong">Player count</td><td>You set it yourself with <code>/players</code>, at any time</td><td>The command does not work; the count is whoever joins</td><td><a href="guide.html?g=magic-find">Magic find and player counts</a></td></tr>
          <tr><td class="strong">Diablo Clone</td><td>Selling a Stone of Jordan to a vendor in a Hell game spawns him in that game</td><td>A server event that other players start</td><td><a href="guide.html?g=diablo-clone">Diablo Clone</a></td></tr>
          <tr><td class="strong">Terror Zones</td><td>Offline has zones of its own</td><td>The server's rotation</td><td><a href="guide.html?g=terror-zones">Terror Zones</a></td></tr>
          <tr><td class="strong">Runewords and recipes</td><td>Some recipes follow different rules offline</td><td>Ladder and non-ladder differ</td><td><a href="guide.html?g=numbers#ladder-rules">Ladder and item versions</a></td></tr>
          <tr><td class="strong">Other players</td><td>None, ever</td><td>Public games exist, but playing in them is not solo</td><td><a href="guide.html?g=solo">Solo self-found</a></td></tr>
        </tbody>
      </table></div>
      <p>Offline and online characters are separate: a character made in one mode stays in that mode. Decide before you roll the character, not halfway through Nightmare.</p>
      <h2>What works better offline</h2>
      <ul>
        <li><strong>The player count is yours.</strong> Treat it as a difficulty slider: raise it while your character clears quickly and lower it when kills slow down. The magic find guide explains why a fast low count beats a slow high one.</li>
        <li><strong>The Annihilus is not gated behind a group.</strong> Offline, Diablo Clone costs one very rare ring and nothing else. Online, you wait for other players to start him.</li>
        <li><strong>Nobody sets your pace.</strong> No server event, no queue, no game full of strangers. Stop when you like and come back to the same game state.</li>
      </ul>
      <h2>What works better online</h2>
      <ul>
        <li><strong>Seasons.</strong> A ladder season is a fresh start shared with everyone else, which some solo players use as a reason to start again.</li>
        <li><strong>The rules some runewords follow.</strong> A few runewords and recipes are tied to ladder or to the expansion. Check the ladder table before you plan a build around one.</li>
        <li><strong>Somewhere to compare.</strong> You still play alone, but the same patch and the same season make it easier to compare notes with other solo players.</li>
      </ul>
      <h2>How to choose</h2>
      <p>If you want control, pick offline: you set the difficulty, you start Diablo Clone when you are ready, and nothing changes unless you change it. If you want a shared fresh start each season, pick online and play in your own games. Either way, the builds, the class paths and the run tracker on this site work the same.</p>
      <h2>Still open</h2>
      <p>This page does not yet say how the player count works on the console versions. The site has not checked it against a patch note, so it does not state it. If you play on a console, try the command in a single-player game; if it is not there, play at the default count and use the class table to pick a build that copes with it.</p>
    `
  },
  {
    id: "challenge-runs",
    published: "2026-12-11",
    updated: "2026-12-11",
    title: "Solo Challenge Runs: Rules That Make D2R New Again",
    category: "Solo play",
    readTime: 6,
    summary: "When solo self-found stops being hard enough: six challenge rules, what each one takes away, and the builds this site rates as able to finish them.",
    body: `
      <p>A challenge run is a rule you set yourself to make an old game new: no mercenary, no shopping, one skill only. Nobody checks it but you, so the rules only work if you write them down before you start. Solo self-found is already a challenge; these go one step further.</p>
      <h2>Before you start</h2>
      <ul>
        <li><strong>Write the rules down</strong> where you will see them, and decide in advance what happens if you break one by accident.</li>
        <li><strong>Pick a build that suits the rule.</strong> The suggestions below come from this site's own ratings: how much gear a build needs, when it comes online and how well it plays alone.</li>
        <li><strong>Track the run</strong> with the <a href="run.html">run tracker</a>, and write it up as a <a href="chronicles.html">chronicle</a> if it goes somewhere worth telling.</li>
      </ul>
      <h2>Six challenges</h2>
      <div class="table-wrap"><table class="data">
        <thead><tr><th scope="col">Challenge</th><th scope="col">The rule</th><th scope="col">What it takes away</th><th scope="col">Builds that suit it</th></tr></thead>
        <tbody>
          <tr><td class="strong">No mercenary</td><td>Never hire one, or never revive one</td><td>Your only partner: a tank, an aura and a second source of damage</td><td><a href="build.html?b=summoner">Summoner Necromancer</a>, <a href="build.html?b=demon-binder">Demon Binder Warlock</a>: their own summons take the merc's place</td></tr>
          <tr><td class="strong">Untwinked</td><td>The character starts with an empty stash and never uses gear another of your characters found</td><td>The head start a shared stash gives a second character</td><td><a href="build.html?b=hammerdin">Hammerdin</a>, <a href="build.html?b=blizzard">Blizzard Sorceress</a>, <a href="build.html?b=trapper">Lightning Trapper</a>: little gear needed and online early</td></tr>
          <tr><td class="strong">Hardcore self-found</td><td>One life, no trading</td><td>Every second chance</td><td>The builds rated 5 for solo play on the <a href="classes.html">class table</a>, which are the most forgiving</td></tr>
          <tr><td class="strong">No shopping</td><td>Never buy gear from a vendor; potions and repairs only</td><td>Early weapons and armour bought in town</td><td><a href="build.html?b=summoner">Summoner Necromancer</a>: the army is online from the first level and needs almost nothing</td></tr>
          <tr><td class="strong">One damage skill</td><td>Put points in one attack only; auras, buffs and synergies are allowed</td><td>A second element for monsters immune to the first</td><td><a href="build.html?b=hammerdin">Hammerdin</a>: its damage is magic, which few monsters resist, and every build page names the <a href="guide.html?g=sunders">sunder charm</a> that breaks the rest</td></tr>
          <tr><td class="strong">Never leave a difficulty early</td><td>Clear every act in a difficulty before moving up, quests included</td><td>The speed of rushing ahead</td><td>Any build; it suits slow, steady builds best, like the <a href="build.html?b=bone-necro">Bone Caster</a></td></tr>
        </tbody>
      </table></div>
      <h2>Making a challenge fair to yourself</h2>
      <p>Most challenges get harder in Nightmare, when monsters start to be immune to an element. Read the <a href="guide.html?g=difficulty-gates">difficulty gates</a> before you start and decide whether the rule bends there or holds. A rule that bends is still a challenge; a rule that bends without warning is just a broken rule.</p>
      <p>If a run dies or stalls, that is a result too. Write down where it failed and why: the next run starts from there.</p>
    `
  },
  {
    id: "gambling",
    published: "2026-12-12",
    updated: "2026-12-12",
    title: "Gambling: Gheed's shop, worth it or not",
    category: "Gear",
    readTime: 7,
    summary: "How the gamble roll actually works, what a character level buys you, and which items are worth the gold when you cannot trade.",
    body: `
      <p>Gold is the one resource a solo character never runs short of and almost never spends. Vendors sell nothing you need after Act I, repairs cost little, and the counter in the corner of the screen keeps climbing. Gambling is where it goes: every town has a vendor who shows a window of items, you pay for one, and the game rolls it after you buy.</p>

      <h2>How the roll works</h2>
      <p>One vendor per act gambles: Gheed in Act I, Elzix in Act II, Alkor in Act III, Jamella in Act IV, and Nihlathak or, once she is rescued, Anya in Act V. Which one you use changes the window, not the roll.</p>
      <p>What the window offers depends on your character level and nothing else. Blizzard's old reference site puts it plainly: the number of players, the act and the difficulty have no effect, only the level of the character. Magic find does not help either — the same page answers that one with a single word, "No".</p>
      <p>Every item in the window is generated at an item level of your character level minus five to plus four, with a floor at five. A level 90 character therefore rolls item levels 85 to 94. The game never shows that number, and it decides which affixes the item can roll. The item can also come out as the exceptional or elite version of the base you bought, but only once that item level reaches the version's own level: a diadem's is 85, so a gambled circlet can only become one from character level 81.</p>
      <p>The window shows normal bases only. You cannot see the quality until you have paid, and an exceptional or elite version only shows itself after you buy. Blizzard's old page names one tell, in the circlet line: the window shows whether a slot holds a circlet or a coronet.</p>

      <h2>The odds</h2>
      <p>Quality is rolled last, and nothing you wear or cast changes these four figures.</p>
      <div class="table-wrap" tabindex="0"><table class="data">
        <thead><tr><th>Result</th><th>Chance</th><th>One in</th></tr></thead>
        <tbody>
          <tr><td class="strong">Unique</td><td>0.05%</td><td>2,000</td></tr>
          <tr><td class="strong">Set</td><td>0.10%</td><td>1,000</td></tr>
          <tr><td class="strong">Rare</td><td>10%</td><td>10</td></tr>
          <tr><td class="strong">Magic</td><td>89.85%</td><td>the rest</td></tr>
        </tbody>
      </table></div>
      <p>Read the first row again before you plan a session: two thousand purchases per unique, on a random base from that base's own pool. A unique is a bonus. Rare jewellery and craft bases are the reason to gamble.</p>

      <h2>What to gamble</h2>
      <ul>
        <li><strong>Rings and amulets.</strong> The best use of gold at any level. A rare ring with resistance and life is a real item, and a magic amulet is the base for the caster craft in the <a href="guide.html?g=crafting">crafting guide</a>.</li>
        <li><strong>Boots and gloves.</strong> Movement boots with resistance, and the bases for the blood and hit power glove crafts.</li>
        <li><strong>Circlets, coronets and diadems.</strong> The one slot where the window competes with a boss: a helm any class can wear, rolled at your own item level rather than a monster's.</li>
      </ul>

      <h2>What not to gamble</h2>
      <ul>
        <li><strong>Weapons and body armour.</strong> The pool of bases is enormous, the unique roll is one in two thousand, and it lands on a random base from that pool. The <a href="guide.html?g=drop-locations">guide to where gear drops</a> names the boss for each slot, and the boss is the better route every time.</li>
        <li><strong>Anything you have no plan for.</strong> A unique you will not wear is a stash problem, not a win. The <a href="guide.html?g=duplicates">duplicates guide</a> is the page for that.</li>
      </ul>

      <h2>What it costs</h2>
      <p>The price follows your character level, so the same ring costs more at 90 than at 40. Two things cut it: Gheed's Fortune, the unique grand charm, and the vendor discount on an Edge bow. A gold-find character wants both before a session, not after it. No price is printed here: the pages that state one are unofficial and they disagree, so a wrong number would be worse than none.</p>

      <h2>A solo routine</h2>
      <p>Run the <a href="build.html?b=trav-barb">Travincal gold barbarian</a> until the gold counter is embarrassing, then spend it on rings and amulets at 90, where the item levels land in the band the caster craft wants. Keep every rare ring and amulet with resistance and life, keep the magic ones as craft bases, and sell the rest back before you leave town. When the gold is gone, go and make more.</p>
      <p>Two habits make a session easier to judge. Gamble in a town with a waypoint next to the vendor, and empty the stash first, so what comes out of the window is the only new thing in it.</p>

      <h2>A word on the figures</h2>
      <p>The page this site quotes for gambling is Blizzard's old <a href="https://web.archive.org/web/20261106020712/https://classic.battle.net/diablo2exp/basics/gambling.shtml">Arreat Summit page</a>, which is offline; the copy linked here is an Internet Archive snapshot from November 2026. That page was written for the base game, and no patch note since has moved these figures. If one does, the <a href="guide.html?g=numbers">numbers register</a> is the page that needs the edit: every figure above is on it with the patch it was checked against.</p>
    `
  },
  {
    id: "duplicates",
    published: "2026-12-12",
    updated: "2026-12-12",
    title: "Duplicates, a full stash, and what to do with them",
    category: "Solo play",
    readTime: 5,
    summary: "The second copy of an item is a decision, not a problem: who wears it, what the cube can do with it, and what to sell when the stash is full.",
    body: `
      <p>Solo self-found has one advantage over trading, and it is easy to miss: nothing you find has to leave. There is no trade window, no offer to weigh, nobody to undercut you. That also means the second copy of an item has no obvious home, and a stash fills up with maybes until you stop picking things up, which is the actual cost.</p>

      <h2>First, does the second copy beat the one you wear?</h2>
      <p>Compare in this order, and stop at the first difference that matters.</p>
      <ol>
        <li><strong>Can you wear it?</strong> An item you cannot equip because of Strength or Dexterity is not an upgrade, whatever it rolled.</li>
        <li><strong>Is the base a tier higher?</strong> A better base beats a better roll on a worse one, and the cube can move some items up a tier. <a href="guide.html?g=bases-and-sockets">The bases guide</a> has the tiers and the requirements.</li>
        <li><strong>Does one of them carry skills the other does not?</strong> Wands, claws and sceptres roll skills on the base itself. Two identical-looking wands can be a different item entirely.</li>
        <li><strong>Which has more sockets?</strong> A socket is a jewel, a rune or a runeword, and the extra socket usually beats a small difference in defence or damage.</li>
        <li><strong>Is one ethereal?</strong> Then it is the mercenary's, because it cannot be repaired. That is not a downgrade; it is the best place for it.</li>
        <li><strong>Only now compare the numbers.</strong> If they are still level, the lower requirements win and the other copy is spare.</li>
      </ol>

      <h2>Jobs a spare can do</h2>
      <ul>
        <li><strong>Go on the mercenary.</strong> A spare weapon or body armour that you have outgrown is usually a direct upgrade for a hireling. <a href="guide.html?g=mercenaries">The mercenary guide</a> has the gear and the levels.</li>
        <li><strong>Go to the next character.</strong> A spare that is still good at level 60 is the reason a second run starts faster than the first.</li>
        <li><strong>Go on a swap set.</strong> Magic find for the killing blow and damage the rest of the time is a real strategy, and a spare copy of a farming item is what makes it cheap.</li>
        <li><strong>Become a socket.</strong> Larzuk adds a socket to a rare, set or unique item, which turns a spare you will not wear into a place for a jewel or a resistance rune. The quest is available once per difficulty, so a character has three of them.</li>
      </ul>

      <h2>What the cube will take</h2>
      <p>Two cube recipes turn one item into another, and both are for a spare you would otherwise sell.</p>
      <ul>
        <li><strong>A magic item</strong> plus three perfect gems becomes a new magic item of the same type. This is the charm and jewel reroll, and it is the best use of a spare magic amulet or ring you were keeping for no reason.</li>
        <li><strong>A rare item</strong> plus six perfect skulls becomes a new rare of the same type. Use it on a rare that had one good roll and nothing else.</li>
      </ul>
      <p>No recipe improves a unique. A second copy of a unique is mercenary gear, a second character's gear, or gold. The recipes, including the ones that empty sockets so a base can be reused, are in <a href="guide.html?g=horadric-cube">the cube guide</a>.</p>

      <h2>What to keep because a recipe needs it</h2>
      <p>A stash full of ingredients is not a stash full of junk. Keep every perfect gem and every perfect skull, every jewel including the bad ones, and the runes the crafts use: Ral, Amn, Nef, Ort and Thul. Keep magic amulets, rings and gloves from gambling, because the craft recipes start with a magic item. Keep white and grey bases that match the runewords on your build page. The <a href="guide.html?g=crafting">crafting guide</a> names the recipes and the materials; the <a href="build-planner.html#keep-list">planner's keep list</a> turns the same list into ticks.</p>

      <h2>What to sell</h2>
      <p>Sell anything that fails the checks above and anything that no page for your class or your next character names. The loss is not the sale; the loss is a stash so full of maybes that you stop picking things up. Gold has one real use for a solo character, and that is <a href="guide.html?g=gambling">gambling</a>, so a full stash is best turned into one long session at the vendor rather than ten short ones.</p>

      <h2>When the stash is full</h2>
      <ol>
        <li>Finish the run. Sorting mid-farm is how runs turn into an evening of inventory management.</li>
        <li>Empty the cube and the inventory into the stash before you judge anything.</li>
        <li>Keep the ingredients: perfect gems, perfect skulls, jewels, the craft runes, magic jewellery, and any base your build page names.</li>
        <li>Cube while you still have three of a kind: gems up to perfect, runes up the ladder. The <a href="runes.html">rune checker</a> shows what you already hold and what each step needs.</li>
        <li>Sell the rest, and gamble the gold in one session.</li>
        <li>If you are still unsure about one item, give it a session. If it is still there afterwards and you did not want it, that was the answer.</li>
      </ol>

      <h2>The short version</h2>
      <p>Read the base before the numbers. Ethereal goes to the mercenary, the higher tier beats the better roll, a socket beats a point of defence, and a spare that no character and no recipe can use is gold. Nothing here needs a drop rate to decide, which is why this page has no figures in it: the numbers live in the <a href="guide.html?g=crafting">crafting</a>, <a href="guide.html?g=horadric-cube">cube</a> and <a href="guide.html?g=bases-and-sockets">bases</a> guides, and the decisions live here.</p>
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
  { id: "warlock", label: "Warlock", values: [0, 9, 18, 30, 48, 75, 125], frames: [15, 14, 13, 12, 11, 10, 9] },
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
  { id: "warlock", label: "Warlock", values: [0, 5, 10, 16, 26, 39, 56, 86, 152], frames: [13, 12, 11, 10, 9, 8, 7, 6, 5] },
  { id: "paladin", label: "Paladin", values: [0, 7, 15, 27, 48, 86, 200], frames: [9, 8, 7, 6, 5, 4, 3] },
  { id: "sorceress", label: "Sorceress", values: [0, 5, 9, 14, 20, 30, 42, 60, 86, 142], frames: [15, 14, 13, 12, 11, 10, 9, 8, 7, 6] }
];

const IAS_TABLES = [
  { id: "amazon", label: "Amazon — javelin, base speed −10", values: [0, 10, 26, 50, 95], frames: [11, 10, 9, 8, 7] },
  { id: "amazon-bow", label: "Amazon — bow, base speed 0", values: [0, 9, 20, 37, 63, 105, 200], frames: [13, 12, 11, 10, 9, 8, 7] },
  { id: "assassin", label: "Assassin", values: [0, 9, 19, 32, 54, 86, 152], frames: [14, 13, 12, 11, 10, 9, 8] },
  { id: "barbarian", label: "Barbarian", values: [0, 9, 18, 30, 48, 75, 125], frames: [15, 14, 13, 12, 11, 10, 9] },
  { id: "druid", label: "Druid", values: [0, 7, 15, 23, 35, 52, 78, 117, 194], frames: [18, 17, 16, 15, 14, 13, 12, 11, 10] },
  { id: "necromancer", label: "Necromancer", values: [0, 7, 15, 23, 35, 52, 78, 117, 194], frames: [18, 17, 16, 15, 14, 13, 12, 11, 10] },
  { id: "paladin", label: "Paladin", values: [0, 9, 19, 32, 54, 86, 152], frames: [14, 13, 12, 11, 10, 9, 8] },
  { id: "sorceress", label: "Sorceress", values: [0, 8, 15, 26, 39, 58, 86, 138], frames: [17, 16, 15, 14, 13, 12, 11, 10] },
  { id: "warlock", label: "Warlock", values: [0, 7, 15, 23, 35, 52, 78, 117, 194], frames: [18, 17, 16, 15, 14, 13, 12, 11, 10] }
];

const RUNEWORDS = [
  { name: "Stealth", runes: "Tal · Eth", base: "2-socket body armour", tier: "levelling", effect: "25% FCR, 25% run/walk speed. The first two runes you will find.", bestFor: "Any class", src: "original" },
  { name: "Lore", runes: "Ort · Sol", base: "2-socket helm", tier: "levelling", effect: "+1 all skills, +10 Energy. Level 27 and still useful at 90.", bestFor: "Any class", src: "original" },
  { name: "Ancient's Pledge", runes: "Ral · Ort · Tal", base: "3-socket shield", tier: "levelling", effect: "+43–48% all resistance. The act 2 staple.", bestFor: "Any class", src: "original" },
  { name: "Spirit", runes: "Tal · Thul · Ort · Amn", base: "4-socket sword or shield", tier: "mid", effect: "+2 skills, 25–35% FCR, 55% FHR. The best value item in the game.", bestFor: "Any caster", src: "110" },
  { name: "Insight", runes: "Ral · Tir · Tal · Sol", base: "4-socket polearm or staff", tier: "levelling", effect: "Level 12–17 Meditation. Solves mana for the whole party.", bestFor: "Mercenary", src: "110" },
  { name: "Rhyme", runes: "Shael · Eth", base: "2-socket shield", tier: "levelling", effect: "Cannot be frozen, +25% all res, 25% MF.", bestFor: "Any class", src: "original" },
  { name: "Smoke", runes: "Nef · Lum", base: "2-socket body armour", tier: "levelling", effect: "+50% all resistance. The cheapest Hell survivability fix.", bestFor: "Any class", src: "original" },
  { name: "Treachery", runes: "Shael · Thul · Lem", base: "3-socket body armour", tier: "mid", effect: "45% IAS and Fade — resistance plus damage reduction.", bestFor: "Mercenary", src: "111" },
  { name: "Duress", runes: "Shael · Um · Thul", base: "3-socket body armour", tier: "mid", effect: "Crushing Blow, cold damage and resistances.", bestFor: "Mercenary", src: "110" },
  { name: "Wealth", runes: "Lem · Ko · Tir", base: "3-socket body armour", tier: "mid", effect: "100% magic find, 300% gold find.", bestFor: "Any class", src: "original" },
  { name: "Peace", runes: "Shael · Thul · Amn", base: "3-socket body armour", tier: "mid", effect: "+2 Amazon skills and a chance to cast Valkyrie.", bestFor: "Amazon", src: "111" },
  { name: "Myth", runes: "Hel · Amn · Nef", base: "3-socket body armour", tier: "levelling", effect: "+2 Barbarian skills, replenish life.", bestFor: "Barbarian", src: "111" },
  { name: "Lionheart", runes: "Hel · Lum · Fal", base: "3-socket body armour", tier: "mid", effect: "+25 Str, +15 Dex, +20 Vit, +10 Energy, +50 life, +30 all resistances.", bestFor: "Any class", src: "original" },
  { name: "Bone", runes: "Sol · Um · Um", base: "3-socket body armour", tier: "mid", effect: "+2 Necromancer skills, mana and resistances.", bestFor: "Summoner Necromancer", src: "111" },
  { name: "Chains of Honor", runes: "Dol · Um · Ber · Ist", base: "4-socket body armour", tier: "endgame", effect: "+2 skills, +65% all res, damage reduction.", bestFor: "Any class", src: "110" },
  { name: "Fortitude", runes: "El · Sol · Dol · Lo", base: "4-socket body armour or weapon", tier: "endgame", effect: "300% enhanced damage on a weapon; 20% ctc Chilling Armor on a body.", bestFor: "Mercenary", src: "110" },
  { name: "Enigma", runes: "Jah · Ith · Ber", base: "3-socket body armour", tier: "endgame", effect: "+1 Teleport, +2 skills, enormous Strength.", bestFor: "Hammerdin", src: "110" },
  { name: "Bramble", runes: "Ral · Ohm · Sur · Eth", base: "4-socket body armour", tier: "endgame", effect: "+25–50% poison skill damage and Thorns.", bestFor: "Poison Nova Necromancer", src: "110" },
  { name: "Grief", runes: "Eth · Tir · Lo · Mal · Ral", base: "5-socket sword or axe", tier: "endgame", effect: "+340–400 damage and 20% Deadly Strike. The physical benchmark.", bestFor: "Berserk Barbarian", src: "110" },
  { name: "Breath of the Dying", runes: "Vex · Hel · El · Eld · Zod · Eth", base: "6-socket weapon", tier: "endgame", effect: "Huge damage, life leech, +30 to all attributes.", bestFor: "Whirlwind Barbarian", src: "110" },
  { name: "Oath", runes: "Shael · Pul · Mal · Lum", base: "4-socket sword, axe or mace", tier: "mid", effect: "Indestructible, 50% IAS, very high damage for the rune cost.", bestFor: "Fury Druid", src: "110" },
  { name: "Death", runes: "Hel · El · Vex · Ort · Gul", base: "5-socket sword or axe", tier: "endgame", effect: "50% Crushing Blow and 50% Deadly Strike.", bestFor: "Smiter", src: "110" },
  { name: "Kingslayer", runes: "Mal · Um · Gul · Fal", base: "4-socket sword or axe", tier: "endgame", effect: "33% Crushing Blow, 50% Open Wounds, +1 Vengeance.", bestFor: "Zealot", src: "110" },
  { name: "Call to Arms", runes: "Amn · Ral · Mal · Ist · Ohm", base: "5-socket weapon", tier: "endgame", effect: "Battle Orders and Battle Command on swap.", bestFor: "Any class", src: "110" },
  { name: "Heart of the Oak", runes: "Ko · Vex · Pul · Thul", base: "4-socket staff or mace", tier: "endgame", effect: "+3 skills, 40% FCR, resistances.", bestFor: "Any caster", src: "110" },
  { name: "Crescent Moon", runes: "Shael · Um · Tir", base: "3-socket axe, sword or polearm", tier: "mid", effect: "-35% enemy lightning resistance and Static Field procs.", bestFor: "Nova Sorceress", src: "110" },
  { name: "Lawbringer", runes: "Amn · Lem · Ko", base: "3-socket sword, hammer or scepter", tier: "mid", effect: "Sanctuary aura and Decrepify on striking.", bestFor: "Mercenary", src: "110" },
  { name: "Beast", runes: "Ber · Tir · Um · Mal · Lum", base: "5-socket axe, scepter or hammer", tier: "endgame", effect: "Level 9 Fanaticism — for summoners and mercenaries.", bestFor: "Summoner Necromancer", src: "110" },
  { name: "Last Wish", runes: "Jah · Mal · Jah · Sur · Jah · Ber", base: "6-socket sword, hammer or axe", tier: "endgame", effect: "Might aura, Life Tap and 20% Crushing Blow.", bestFor: "Mercenary", src: "110" },
  { name: "Fury", runes: "Jah · Gul · Eth", base: "3-socket weapon", tier: "endgame", effect: "Fury, Open Wounds and very high damage.", bestFor: "Whirlwind Barbarian", src: "original" },
  { name: "Silence", runes: "Dol · Eld · Hel · Ist · Tir · Vex", base: "6-socket weapon", tier: "endgame", effect: "+2 skills, 20% FHR, huge resistances.", bestFor: "Melee", src: "original" },
  { name: "Hand of Justice", runes: "Sur · Cham · Amn · Lo", base: "4-socket weapon", tier: "endgame", effect: "-20% enemy fire resistance and Holy Fire.", bestFor: "Fire Sorceress", src: "110" },
  { name: "Eternity", runes: "Amn · Ber · Ist · Sol · Sur", base: "5-socket melee or missile weapon", tier: "endgame", effect: "Indestructible, 300–390% damage, +30% IAS, max damage by level, +5 Revive. Ladder and offline only; a non-ladder copy keeps the old 260–310% and Revive charges.", bestFor: "Melee", src: "34" },
  { name: "Honor", runes: "Amn · El · Ith · Tir · Sol", base: "5-socket melee weapon", tier: "levelling", effect: "+1 skills, 25% Deadly Strike, life leech.", bestFor: "Melee", src: "original" },
  { name: "Strength", runes: "Amn · Tir", base: "2-socket melee weapon", tier: "levelling", effect: "25% Crushing Blow and life leech for two runes.", bestFor: "Smiter", src: "original" },
  { name: "Malice", runes: "Ith · El · Eth", base: "3-socket melee weapon", tier: "levelling", effect: "Prevent Monster Heal and Open Wounds — the cheap boss weapon.", bestFor: "Melee", src: "original" },
  { name: "Black", runes: "Thul · Io · Nef", base: "3-socket club, hammer or mace", tier: "levelling", effect: "40% Crushing Blow. The cheapest Uber starter weapon.", bestFor: "Smiter", src: "original" },
  { name: "King's Grace", runes: "Amn · Ral · Thul", base: "3-socket sword or scepter", tier: "levelling", effect: "+100% enhanced damage, attack rating and life leech.", bestFor: "Melee", src: "original" },
  { name: "Passion", runes: "Dol · Ort · Eld · Lem", base: "4-socket weapon", tier: "mid", effect: "+1 Zeal and Berserk as oskills.", bestFor: "Zealot", src: "110" },
  { name: "Voice of Reason", runes: "Lem · Ko · El · Eld", base: "4-socket sword or hammer", tier: "mid", effect: "Frozen Orb procs and cold damage.", bestFor: "Melee", src: "110" },
  { name: "Sanctuary", runes: "Ko · Ko · Mal", base: "3-socket shield", tier: "mid", effect: "Huge defence against missiles and resistances.", bestFor: "Paladin", src: "110" },
  { name: "Splendor", runes: "Eth · Lum", base: "2-socket shield", tier: "levelling", effect: "+1 skills, 20% FCR, magic find.", bestFor: "Any caster", src: "110" },
  { name: "Exile", runes: "Vex · Ohm · Ist · Dol", base: "4-socket paladin shield", tier: "endgame", effect: "Defiance aura and Life Tap on striking.", bestFor: "Smiter", src: "110" },
  { name: "Phoenix", runes: "Vex · Vex · Lo · Jah", base: "4-socket weapon or shield", tier: "endgame", effect: "Redemption aura and -28% enemy fire resistance.", bestFor: "Fire Sorceress", src: "110" },
  { name: "Dream", runes: "Io · Jah · Pul", base: "3-socket helm or shield", tier: "endgame", effect: "Level 15 Holy Shock — the Dream paladin's engine.", bestFor: "Paladin", src: "110" },
  { name: "Dragon", runes: "Sur · Lo · Sol", base: "3-socket body armour or shield", tier: "endgame", effect: "Level 14 Holy Fire and Strength.", bestFor: "Paladin", src: "110" },
  { name: "Rift", runes: "Hel · Ko · Lem · Gul", base: "4-socket scepter or polearm", tier: "mid", effect: "Frozen Orb procs on striking.", bestFor: "Melee", src: "110" },
  { name: "Chaos", runes: "Fal · Ohm · Um", base: "3-socket claw", tier: "endgame", effect: "Whirlwind on an assassin, plus cold damage.", bestFor: "Assassin", src: "110" },
  { name: "Faith", runes: "Ohm · Jah · Lem · Eld", base: "4-socket bow", tier: "endgame", effect: "Level 12–15 Fanaticism and +skills.", bestFor: "Physical Bowazon", src: "110" },
  { name: "Harmony", runes: "Tir · Ith · Sol · Ko", base: "4-socket bow", tier: "levelling", effect: "Vigor aura and elemental damage — the budget bow.", bestFor: "Any class", src: "110" },
  { name: "Ice", runes: "Amn · Shael · Jah · Lo", base: "4-socket bow or crossbow", tier: "endgame", effect: "Holy Freeze aura and heavy cold damage.", bestFor: "Freezing Arrow Magezon", src: "110" },
  { name: "Brand", runes: "Jah · Lo · Mal · Gul", base: "4-socket bow", tier: "endgame", effect: "Bone Spear and Exploding Arrow procs.", bestFor: "Physical Bowazon", src: "110" },
  { name: "Wrath", runes: "Pul · Lum · Ber · Mal", base: "4-socket bow", tier: "endgame", effect: "Life Tap and Decrepify procs for a mercenary.", bestFor: "Mercenary", src: "110" },
  { name: "Mist", runes: "Cham · Shael · Gul · Thul · Ith", base: "5-socket bow", tier: "endgame", effect: "Concentration aura, +3 skills and 100% pierce.", bestFor: "Physical Bowazon", src: "d2r" },
  { name: "Edge", runes: "Tir · Tal · Amn", base: "3-socket bow", tier: "levelling", effect: "Thorns aura and cheaper vendor prices — the gambling bow.", bestFor: "Any class", src: "110" },
  { name: "White", runes: "Dol · Io", base: "2-socket wand", tier: "mid", effect: "+3 Poison and Bone skills on top of the wand's own staffmods.", bestFor: "Bone Caster", src: "original" },
  { name: "Nadir", runes: "Nef · Tir", base: "2-socket helm", tier: "levelling", effect: "Cheap defence and Cloak of Shadows charges.", bestFor: "Any class", src: "original" },
  { name: "Delirium", runes: "Lem · Ist · Io", base: "3-socket helm", tier: "mid", effect: "+2 skills, 25% MF, and Delirium procs.", bestFor: "Any class", src: "110" },
  { name: "Flickering Flame", runes: "Nef · Pul · Vex", base: "3-socket helm", tier: "endgame", effect: "+3 fire skills and -10–15% enemy fire resistance.", bestFor: "Fire Sorceress", src: "d2r" },
  { name: "Metamorphosis", runes: "Io · Cham · Fal", base: "3-socket helm", tier: "endgame", effect: "Werewolf and Werebear skill bonuses for shapeshifters. Ladder only in the base game; Ladder and Non-Ladder with Reign of the Warlock.", bestFor: "Fury Druid", src: "ladder", ladder: "only" },
  { name: "Plague", runes: "Cham · Shael · Um", base: "3-socket sword, dagger or claw", tier: "endgame", effect: "Cleansing aura, Lower Resist procs, -23% enemy poison resistance.", bestFor: "Assassin", src: "d2r" },
  { name: "Mosaic", runes: "Mal · Gul · Amn", base: "3-socket claw", tier: "endgame", effect: "Finishers keep Martial Arts charges. The whole Mosaic build. Non-Ladder only.", bestFor: "Mosaic Assassin", src: "ladder", ladder: "off" },
  { name: "Pattern", runes: "Tal · Ort · Thul", base: "3-socket claw", tier: "levelling", effect: "+15% all resistance and elemental damage for a levelling assassin.", bestFor: "Assassin", src: "d2r" },
  { name: "Obedience", runes: "Hel · Ko · Thul · Eth · Fal", base: "5-socket polearm", tier: "mid", effect: "Crushing Blow and huge damage on a mercenary.", bestFor: "Mercenary", src: "110" },
  { name: "Infinity", runes: "Ber · Mal · Ber · Ist", base: "4-socket polearm or spear", tier: "endgame", effect: "Level 12 Conviction. The lightning build enabler.", bestFor: "Nova Sorceress", src: "110" },
  { name: "Steel", runes: "Tir · El", base: "2-socket sword, axe or mace", tier: "levelling", effect: "20% damage, 25% IAS and 50% Open Wounds for two low runes.", bestFor: "Melee", src: "original" },
  { name: "Leaf", runes: "Tir · Ral", base: "2-socket staff", tier: "levelling", effect: "+3 Fire skills and fire damage. The cheapest fire sorceress start.", bestFor: "Fire Sorceress", src: "original" },
  { name: "Zephyr", runes: "Ort · Eth", base: "2-socket bow or crossbow", tier: "levelling", effect: "25% IAS, 25% run/walk and lightning damage on a starting bow.", bestFor: "Amazon", src: "original" },
  { name: "Holy Thunder", runes: "Eth · Ral · Ort · Tal", base: "4-socket scepter", tier: "levelling", effect: "60% damage, lightning damage and +60% lightning resistance.", bestFor: "Melee", src: "original" },
  { name: "Radiance", runes: "Nef · Sol · Ith", base: "3-socket helm", tier: "levelling", effect: "+10 Energy, +10 Vitality, +33 mana and damage reduction.", bestFor: "Any class", src: "original" },
  { name: "Melody", runes: "Shael · Ko · Nef", base: "3-socket bow or crossbow", tier: "mid", effect: "+3 Bow and Crossbow skills and 300% damage to undead.", bestFor: "Amazon", src: "original" },
  { name: "Memory", runes: "Lum · Io · Sol · Eth", base: "4-socket staff", tier: "mid", effect: "+3 Sorceress skills and 33% FCR on a staff.", bestFor: "Any caster", src: "original" },
  { name: "Venom", runes: "Tal · Dol · Mal", base: "3-socket weapon", tier: "mid", effect: "Ignores target defence, prevents monster heal and adds poison.", bestFor: "Melee", src: "original" },
  { name: "Wind", runes: "Sur · El", base: "2-socket melee weapon", tier: "endgame", effect: "40% IAS, 120–160% damage and a chance to cast Twister. A high rune for a modest weapon.", bestFor: "Melee", src: "110" },
  { name: "Doom", runes: "Hel · Ohm · Um · Lo · Cham", base: "5-socket axe, polearm or hammer", tier: "endgame", effect: "Holy Freeze aura and -40–60% enemy cold resistance.", bestFor: "Melee", src: "110" },
  { name: "Destruction", runes: "Vex · Lo · Ber · Jah · Ko", base: "5-socket polearm or sword", tier: "endgame", effect: "350% damage with magic damage added, on five high runes.", bestFor: "Melee", src: "110" },
  { name: "Gloom", runes: "Fal · Um · Pul", base: "3-socket body armour", tier: "mid", effect: "+30 all resistance, 10% FHR and half freeze duration.", bestFor: "Any class", src: "110" },
  { name: "Prudence", runes: "Mal · Tir", base: "2-socket body armour", tier: "mid", effect: "+25–35 all resistance and 25% faster hit recovery for a Mal.", bestFor: "Any class", src: "110" },
  { name: "Stone", runes: "Shael · Um · Pul · Lum", base: "4-socket body armour", tier: "endgame", effect: "+220–260% defence, +16 Strength and Vitality, 60% FHR.", bestFor: "Any class", src: "110" },
  { name: "Famine", runes: "Fal · Ohm · Ort · Jah", base: "4-socket axe or hammer", tier: "endgame", effect: "270–320% damage, 180–200 magic damage, life leech and no healing for the target.", bestFor: "Melee", src: "110" },
  { name: "Enlightenment", runes: "Pul · Ral · Sol", base: "3-socket body armour", tier: "mid", effect: "+2 Sorceress skills with Blaze and Fire Ball procs.", bestFor: "Fire Sorceress", src: "111" },
  { name: "Principle", runes: "Ral · Gul · Eld", base: "3-socket body armour", tier: "mid", effect: "+2 Paladin skills, +100–150 life and Holy Bolt on striking.", bestFor: "Paladin", src: "111" },
  { name: "Rain", runes: "Ort · Mal · Ith", base: "3-socket body armour", tier: "mid", effect: "+2 Druid skills, +100–150 mana, Twister and Cyclone Armor procs.", bestFor: "Druid", src: "111" },
  { name: "Bulwark", runes: "Shael · Io · Sol", base: "3-socket helm", tier: "mid", effect: "4–6% life leech, 5% maximum life and 10–15% damage reduction.", bestFor: "Melee", src: "d2r" },
  { name: "Cure", runes: "Shael · Io · Tal", base: "3-socket helm", tier: "mid", effect: "Level 1 Cleansing aura and poison length cut by half.", bestFor: "Any class", src: "d2r" },
  { name: "Ground", runes: "Shael · Io · Ort", base: "3-socket helm", tier: "mid", effect: "Lightning resist 40–60% and 10–15% lightning absorb.", bestFor: "Any class", src: "d2r" },
  { name: "Hearth", runes: "Shael · Io · Thul", base: "3-socket helm", tier: "mid", effect: "Cold resist 40–60%, cold absorb and cannot be frozen.", bestFor: "Any class", src: "d2r" },
  { name: "Temper", runes: "Shael · Io · Ral", base: "3-socket helm", tier: "mid", effect: "Fire resist 40–60% and 10–15% fire absorb.", bestFor: "Any class", src: "d2r" },
  { name: "Hustle", runes: "Shael · Ko · Eld", base: "3-socket body armour or weapon", tier: "mid", effect: "65% run/walk and 40% IAS in armour; 180–200% damage in a weapon.", bestFor: "Any class", src: "d2r" },
  { name: "Wisdom", runes: "Pul · Ith · Eld", base: "3-socket helm", tier: "mid", effect: "33% piercing attack, 4–8% mana leech and cannot be frozen.", bestFor: "Amazon", src: "d2r" },
  { name: "Unbending Will", runes: "Fal · Io · Ith · Eld · El · Hel", base: "6-socket sword", tier: "mid", effect: "300–350% damage, 8–10% life leech and Taunt procs.", bestFor: "Barbarian", src: "d2r" },
  { name: "Obsession", runes: "Zod · Ist · Lem · Lum · Io · Nef", base: "6-socket staff", tier: "endgame", effect: "+4 all skills, 65% FCR and +60–70 all resistance.", bestFor: "Any caster", src: "d2r" },
  { name: "Pride", runes: "Cham · Sur · Io · Lo", base: "4-socket polearm or spear", tier: "endgame", effect: "Level 16–20 Concentration aura, for a mercenary.", bestFor: "Mercenary", src: "d2r" },
  { name: "Authority", runes: "Hel · Shael · Ral", base: "3-socket body armour", tier: "mid", effect: "+2 Warlock skills, 40–60% damage and 20% faster hit recovery.", bestFor: "Warlock", src: "d2io" },
  { name: "Coven", runes: "Ist · Ral · Io", base: "3-socket helm", tier: "mid", effect: "+1 all skills, 20% FCR and 26–40% magic find.", bestFor: "Any caster", src: "d2io" },
  { name: "Vigilance", runes: "Dol · Gul", base: "2-socket shield or grimoire", tier: "mid", effect: "+25–35 all resistance, 30% faster block and +20–40 life and mana.", bestFor: "Warlock", src: "d2io" },
  { name: "Ritual", runes: "Amn · Shael · Ohm", base: "3-socket dagger", tier: "endgame", effect: "250–320% damage, 40% IAS and 7% life leech on a dagger.", bestFor: "Melee", src: "d2io" },
  { name: "Void", runes: "Thul · Zod · Ist", base: "3-socket dagger", tier: "endgame", effect: "+2 all skills, 40% FCR and 10–15% magic skill damage.", bestFor: "Warlock", src: "d2io" },
];
/* What each base type in a recipe actually means. The rune checker prints the
   note for every type a base names, because "body armour" is chest armour only
   and the game treats a mace, a hammer and a club as three different types. */
const BASE_TYPES = {
  "body armour": "chest armour only: no helm, shield, gloves, boots or belt",
  "helm": "a helm, cap or mask only",
  "shield": "any shield, paladin shields included",
  "grimoire": "a Warlock grimoire: an off-hand book, not a shield",
  "paladin shield": "a paladin-only shield",
  "sword": "a sword only",
  "axe": "an axe only",
  "mace": "a mace only, not a hammer or club",
  "club": "a club only",
  "hammer": "a hammer or maul only",
  "scepter": "a scepter only",
  "polearm": "a polearm only, not a spear",
  "spear": "a spear only",
  "staff": "a staff only",
  "bow": "a bow only",
  "crossbow": "a crossbow only",
  "claw": "an assassin claw only",
  "wand": "a wand only",
  "dagger": "a dagger only",
  "weapon": "any weapon: sword, axe, mace, polearm, staff, bow, wand, dagger or claw",
  "melee weapon": "a hand weapon only: not a bow, crossbow or staff",
};
/* Where each recipe was checked. Every runeword row names one of these, and the
   metrics page links it, so a reader can follow a recipe back to its source. */
const RUNEWORD_SOURCES = {
  original: { label: "Arreat Summit — original runewords (archive)", url: "https://web.archive.org/web/20261013123752/https://classic.battle.net/diablo2exp/items/runewords-original.shtml" },
  "110": { label: "Arreat Summit — patch 1.10 runewords (archive)", url: "https://web.archive.org/web/20261009210937/https://classic.battle.net/diablo2exp/items/runewords-110.shtml" },
  "111": { label: "Arreat Summit — patch 1.11 runewords (archive)", url: "https://web.archive.org/web/20261027164913/https://classic.battle.net/diablo2exp/items/runewords-111.shtml" },
  d2r: { label: "Maxroll — Diablo II: Resurrected runewords", url: "https://maxroll.gg/d2/items/runewords" },
  ladder: { label: "D2Runewizard — the Ladder-only list", url: "https://d2runewizard.com/ladder" },
  d2io: { label: "diablo2.io — runeword list", url: "https://diablo2.io/runewords" },
  "34": { label: "Blizzard — Ladder Season 16 notes (patch 3.4)", url: "https://news.blizzard.com/en-us/article/24316567/diablo-ii-resurrected-ladder-season-16" }
};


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
  ["Thul", "Amn", "3", "Chipped Topaz"],
  ["Amn", "Sol", "3", "Chipped Amethyst"],
  ["Sol", "Shael", "3", "Chipped Sapphire"],
  ["Shael", "Dol", "3", "Chipped Ruby"],
  ["Dol", "Hel", "3", "Chipped Emerald"],
  ["Hel", "Io", "3", "Chipped Diamond"],
  ["Io", "Lum", "3", "Flawed Topaz"],
  ["Lum", "Ko", "3", "Flawed Amethyst"],
  ["Ko", "Fal", "3", "Flawed Sapphire"],
  ["Fal", "Lem", "3", "Flawed Ruby"],
  ["Lem", "Pul", "3", "Flawed Emerald"],
  ["Pul", "Um", "2", "Flawed Diamond"],
  ["Um", "Mal", "2", "Topaz"],
  ["Mal", "Ist", "2", "Amethyst"],
  ["Ist", "Gul", "2", "Sapphire"],
  ["Gul", "Vex", "2", "Ruby"],
  ["Vex", "Ohm", "2", "Emerald"],
  ["Ohm", "Lo", "2", "Diamond"],
  ["Lo", "Sur", "2", "Flawless Topaz"],
  ["Sur", "Ber", "2", "Flawless Amethyst"],
  ["Ber", "Jah", "2", "Flawless Sapphire"],
  ["Jah", "Cham", "2", "Flawless Ruby"],
  ["Cham", "Zod", "2", "Flawless Emerald"]
];

const RUNE_FARMING = [
  { name: "The Countess", where: "Forgotten Tower 5, Black Marsh — Act I", range: "Normal El–Ral · Nightmare to Io · Hell to Ist", how: "Her bonus rune drop fires on top of normal loot, so keep the player count low (1–2) and the run short. Thirty to sixty seconds door to door, and she drops Keys of Terror too." },
  { name: "The Hellforge", where: "River of Flame — Act IV quest", range: "Normal El–Amn · Nightmare Sol–Um · Hell Hel–Gul", how: "One rune per character per difficulty, with equal odds across the whole range. A rushed Act IV mule is a guaranteed shot at Gul." },
  { name: "Lower Kurast superchests", where: "Lower Kurast — Act III, Hell", range: "High runes, up to Ber", how: "Set /players 7–8 offline, open the huts and the campfire stash, and leave. No kills required, twenty to thirty seconds a run, and a fixed map is worth re-rolling for." },
  { name: "The Cow Level", where: "Secret Cow Level — Act I, Hell", range: "Every rune in the game, Zod included", how: "Density instead of targeting. Five to eight minutes a clear, and only worth it on a build that kills the whole screen." },
  { name: "Travincal & Chaos Sanctuary", where: "Act III and Act IV — Hell", range: "Every rune the area level allows", how: "High-level monsters packed into short, repeatable runs. Travincal also pays gold and charms; Chaos adds seal bosses and Diablo." },
  { name: "Terror Zones", where: "Thirty-minute rotation — Hell, after Baal", range: "Every rune, plus sunder charms", how: "The highest monster levels in the game. Farm the Terror Zone your build clears fastest, not the one with the best reputation." }
];

const SUNDERS = [
  { name: "Black Cleft", breaks: "Magic", penalty: "Magic resistance -45% to -65%", note: "For Hammerdins, bone necromancers and anything magic-based." },
  { name: "Bone Break", breaks: "Physical", penalty: "Physical damage taken +10% to +20%", note: "For melee and bowazons. It does nothing for a mercenary or summons. Hurts against hard hitters." },
  { name: "Cold Rupture", breaks: "Cold", penalty: "Cold resistance -70% to -90%", note: "Blizzard sorceresses barely notice the penalty and gain the world." },
  { name: "Crack of the Heavens", breaks: "Lightning", penalty: "Lightning resistance -70% to -90%", note: "Pairs with Infinity and Griffon's for lightning builds." },
  { name: "Flame Rift", breaks: "Fire", penalty: "Fire resistance -70% to -90%", note: "Fire sorceresses and fire druids, who otherwise cannot farm Hell." },
  { name: "Rotting Fissure", breaks: "Poison", penalty: "Poison resistance -70% to -90%", note: "Poison necromancers, plus anyone running Venom." }
];

/* The one sentence about who a sunder charm helps. Every build page prints it
   in its sunder panel, and the build fails if the sunders guide or a build's own
   why says it in other words. One wording, one place to change it. */
const SUNDER_RULE = "A sunder charm only helps the character wearing it. It does nothing for your mercenary, your summons, your traps or anyone in your party, because the effect applies to the skills you cast yourself.";

const AREAS = [
  { act: "I", level: 85, name: "Mausoleum", from: "Burial Grounds", note: "No cold immunes worth mentioning" },
  { act: "I", level: 85, name: "Underground Passage Level 2", from: "Stony Field", note: "Added in patch 2.4" },
  { act: "I", level: 85, name: "The Pit, Levels 1–2", from: "Tamoe Highland", note: "The classic starter farm" },
  { act: "II", level: 85, name: "Stony Tomb, Levels 1–2", from: "Rocky Waste", note: "Added in patch 2.4, wide open" },
  { act: "II", level: 85, name: "Maggot Lair Level 3", from: "Far Oasis", note: "Tight corridors" },
  { act: "II", level: 85, name: "Ancient Tunnels", from: "Lost City", note: "No natural cold immunes" },
  { act: "III", level: 85, name: "Arachnid Lair", from: "Spider Forest", note: "Added in patch 2.4" },
  { act: "III", level: 85, name: "Swampy Pit, Levels 1–3", from: "Flayer Jungle", note: "Added in patch 2.4" },
  { act: "III", level: 85, name: "Sewers Levels 1–2", from: "Kurast Bazaar", note: "Added in patch 2.4" },
  { act: "III", level: 85, name: "Ruined Temple / Disused Fane", from: "Kurast Bazaar", note: "Small, quick, good for lightning" },
  { act: "III", level: 85, name: "Forgotten Temple / Reliquary", from: "Upper Kurast", note: "Compact layouts" },
  { act: "IV", level: 85, name: "River of Flame", from: "River of Flame waypoint", note: "Good density on the way to Chaos" },
  { act: "IV", level: 85, name: "Chaos Sanctuary", from: "River of Flame waypoint", note: "The best all-round farm in the game" },
  { act: "V", level: 85, name: "Abaddon", from: "Frigid Highlands", note: "Added in patch 2.4" },
  { act: "V", level: 85, name: "Pit of Acheron", from: "Arreat Plateau", note: "Added in patch 2.4" },
  { act: "V", level: 85, name: "Drifter Cavern", from: "Glacial Trail", note: "Added in patch 2.4" },
  { act: "V", level: 85, name: "Infernal Pit", from: "Frozen Tundra", note: "Added in patch 2.4" },
  { act: "V", level: 85, name: "Icy Cellar", from: "Ancients' Way", note: "Added in patch 2.4" },
  { act: "V", level: 85, name: "Worldstone Keep, Levels 1–3", from: "Worldstone Keep waypoint", note: "Dense and dangerous" },
  { act: "V", level: 85, name: "Throne of Destruction", from: "Worldstone Keep Level 3", note: "Baal runs" }
];

const CLASS_ORDER = ["Amazon", "Assassin", "Barbarian", "Druid", "Necromancer", "Paladin", "Sorceress", "Warlock"];

/* What changed on this site, newest first, and why. The build writes this list
   into /updates, so a reader can see the site is maintained and follow a change
   back to the page it touched. */
const UPDATES = [
  {
    date: "2026-12-13",
    title: "The search box now finds an item or a runeword by name",
    body: "Type “Shako” or “Enigma” into the search box and it goes to the item list or the runeword table with the name already in the filter. Build pages also link the gear they name to the item list, so the level to wear it is one click away. On a phone, the item list now says when the table scrolls sideways.",
    link: "/items",
    label: "Search and items"
  },
  {
    date: "2026-12-12",
    title: "Sunder charms do nothing for pets, traps or hirelings",
    body: "Three build pages said a sunder charm helps the damage of skeletons, bound demons or traps, and the charm list said Bone Break suits a physical mercenary. It does not: a sunder only works on the skills of the character wearing it. The Summoner, the Demon Binder and the Lightning Trapper now say what their charm actually does, the trapper's charm slot goes to skills instead, and the numbers register has the rule with its source.",
    link: "/guide/numbers#sunder-who",
    label: "The sunder rule"
  },
  {
    date: "2026-12-12",
    title: "Two guides: gambling, and a stash full of duplicates",
    body: "Gambling has a page with the odds and the item level rule, both sourced. So does the question every solo stash runs into: what to do with the second copy.",
    link: "guide.html?g=gambling",
    label: "Gambling"
  },
  {
    date: "2026-12-12",
    title: "Every runeword in the game, and a page for every item",
    body: "The runeword table now holds all 98 recipes, the cheap solo ones included. A new items page lists every unique and set item with the level you need to wear it.",
    link: "guide.html?g=numbers#gambling",
    label: "Runeword table"
  },
  {
    date: "2026-12-12",
    title: "The classic runeword lists have a link that works again",
    body: "The Arreat Summit held Blizzard's own list of the original, 1.10 and 1.11 runewords, and every classic recipe on this site was checked against it. The host is now offline: its name points at an address that no longer exists, so every link to it was dead. The runeword table sends each classic recipe to an Internet Archive copy of the same page, taken while the site was up, and the numbers register names a live list split by patch as the cross-check.",
    link: "guide.html?g=numbers",
    label: "The numbers register"
  },
  {
    date: "2026-12-12",
    title: "The mercenary guide says where each hireling's skills come from",
    body: "The mercenary guide listed the four hirelings as a paragraph and had two rules wrong. Patch 2.4 opened the Act II hire menu on Nightmare and Hell to all six auras, so the aura is not tied to the difficulty any more, and the hire menu now offers a hireling at your character's level instead of a fixed level for each difficulty. Both are corrected, every version of every hireling is in one table, and every build on the site has a recommended hireling and weapon. The rules sit in the numbers register with the two sources behind them.",
    link: "guide.html?g=mercenaries",
    label: "The mercenary guide"
  },
  {
    date: "2026-12-11",
    title: "A front door for playing alone",
    body: "Meta Moo has always been written for solo self-found play, but the solo pages were scattered. Playing alone now gathers them in the order a run needs them, from the first character to the Grail, for solo players online, offline and on hardcore. Two new guides fill the gaps: what changes between offline and online when nobody else is in your game, and six challenge runs with the builds the site rates as able to finish them.",
    link: "/solo",
    label: "Playing alone"
  },
  {
    date: "2026-12-11",
    title: "Where to farm it, and three new pages",
    body: "Every build now says which area feeds each gear tier, solo, with no drop odds invented. Three pages are new: one table that puts the eight classes side by side, a tracker for the run itself, and what to do in the first week of a new patch.",
    link: "/classes",
    label: "New pages"
  },
  {
    date: "2026-12-11",
    title: "A page for the Warlock",
    body: "The newest class now has a page of its own: the three Warlock builds side by side, what to take at every level with nothing traded, and the Necromancer question answered from the two build pages. It is written from the same data as the class path and the builds, so it cannot drift from them.",
    link: "/warlock",
    label: "The Warlock"
  },
  {
    date: "2026-12-11",
    title: "A Holy Grail tracker",
    body: "Tick off every unique, set item and runeword as it drops: 397 uniques, 135 set items in 34 sets and 98 runewords, Reign of the Warlock items included. The list is read from the game's own tables, not typed by hand. Your ticks stay in your browser, with a backup file to keep them safe or move them to another device.",
    link: "/grail",
    label: "Holy Grail tracker"
  },
  {
    date: "2026-12-11",
    title: "The solo question, answered first",
    body: "The build list and the class page now answer the best-solo-class question before anything else. The site names the Summoner Necromancer as the safest first run, with the Hammerdin, Blizzard Sorceress and Lightning Trapper behind it and a reason for each. Those ratings are the site's own, not a fact about the game.",
    link: "/start",
    label: "Best solo class"
  },
  {
    date: "2026-12-10",
    title: "Choosing a class, said out loud",
    body: "The class page now says how to pick a class before it lists the eight paths. Every table in a guide can also be reached and scrolled with the keyboard, and the not-found page no longer loads the whole data file.",
    link: "/start",
    label: "Start a class"
  },
  {
    date: "2026-12-10",
    title: "The Ladder rule, two ways",
    body: "The register said eight recipes are Ladder-only. That holds in the base game only: with Reign of the Warlock they can be made in Non-Ladder. The page now states both readings and names the sources that differ.",
    link: "guide.html?g=numbers#ladder-rules",
    label: "Ladder and item versions"
  },
  {
    date: "2026-12-10",
    title: "A guard on the numbers",
    body: "The build now fails when a guarded number changes, or when a claim was last checked before the live patch shipped. A stale figure stops the deploy instead of reaching a reader.",
    link: "guide.html?g=numbers",
    label: "The numbers register"
  },
  {
    date: "2026-12-10",
    title: "Numbers, and the patch they were checked on",
    body: "Every patch-sensitive number on the site now sits on one page with the patch it was checked against and a link to the source.",
    link: "guide.html?g=numbers",
    label: "Read the register"
  },
  {
    date: "2026-12-10",
    title: "Ladder rules in one place",
    body: "3.3 freed most recipes for Non-Ladder and held eight back. Those eight are Ladder only in the base game. Mosaic is the other exception: it can be made in Non-Ladder only. The register states both rules.",
    link: "guide.html?g=numbers#ladder-rules",
    label: "Ladder and item versions"
  },
  {
    date: "2026-12-10",
    title: "A report link on every guide",
    body: "A wrong number is now one click from the site tracker, with the page and the patch already filled in.",
    link: "https://github.com/adambeltz2/diablo-2/issues",
    label: "Report a mistake"
  },
  {
    date: "2026-12-10",
    title: "Your next run, in three steps",
    body: "A new page joins a build to the charm it names and to the areas that pay: pick the build, read the area list, keep what the runewords ask for.",
    link: "route.html",
    label: "Open the route page"
  }
];

/* ============================================================
   CHRONICLES — first-person memoirs, written years after the run.
   Each one is a solo self-found character, tied to a build.
   ============================================================ */

const CHRONICLES = [
  {
    id: "last-light",
    published: "2026-12-06",
    updated: "2026-12-06",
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
    published: "2026-12-06",
    updated: "2026-12-06",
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
    published: "2026-12-07",
    updated: "2026-12-07",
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
  Amazon: {
    cls: "Amazon",
    eyebrow: "Start here · Amazon",
    title: "So you want to be an Amazon",
    hook: [
      "You will throw one javelin, it will come back, and that is the whole economy of the class. No mana potions, no cast delay, no cooldowns — just a weapon that returns and a screen that empties.",
      "She is the best area-clear in the game once she has pierce, and the most gear-hungry melee-ranged character before it. The javelin build is cheap because Titan's Revenge is target-farmable; the bow build is expensive because every bow that matters is a runeword or a Windforce."
    ],
    archetypeIntro: "Two real builds and one that is mostly for people who are bored of the other two. Start with the javelins.",
    archetypes: [
      {
        name: "The Lightning Javazon",
        tagline: "One throw, a screen of bolts.",
        fit: "First character · clears Hell · no trades",
        body: "Lightning Fury fans out and multiplies every time it pierces, so pierce is a damage stat and Razortail is a weapon. Charged Strike handles bosses and single targets. Titan's Revenge is target-farmable from Nightmare Mephisto and the rest of the gear is shopped.",
        buildId: "javazon"
      },
      {
        name: "The Physical Bowazon",
        tagline: "Strafe, and never stop moving.",
        fit: "Second character · wants a bow",
        body: "Strafe with Penetrate, Pierce and Critical Strike, and a Faith or Windforce behind it. It is the most satisfying ranged build in the game and the most expensive: without a real bow it is a slower javazon with worse clear and no lightning.",
        buildId: "bowazon"
      },
      {
        name: "The Magezon",
        tagline: "Freezing Arrow, and nothing reaches you.",
        fit: "Third character · you want to be left alone",
        body: "Freezing Arrow with Cold Arrow behind it freezes whole packs in place, and Frozen Arrow's splash means you never aim at a single monster. It is slow against bosses and cheap to equip, and it is the safest bow build a solo player can run.",
        buildId: "magezon"
      }
    ],
    focusTitle: "If you want to focus on javelins",
    focusIntro: "Lightning Fury is a pierce build wearing a throwing weapon. These are the levers that make it work.",
    focus: [
      {
        head: "Pierce is damage, not utility",
        body: "Every monster a Lightning Fury bolt pierces releases more bolts. Razortail plus a single point in Pierce gets you close to 100%, and that one point is worth more than any rare ring you will find."
      },
      {
        head: "Charged Strike is the boss button",
        body: "It stacks bolts into a single target, which is the one thing Lightning Fury cannot do. Every boss, every immune monster your mercenary is holding, every council member: Charged Strike, not Fury."
      },
      {
        head: "Lightning immunes need a sunder and -resistance",
        body: "A Crack of the Heavens sunder takes them to 95% resistance, which is still almost nothing. The build only ignores immunities once the mercenary has Infinity or you are wearing Griffon's Eye — plan both halves."
      },
      {
        head: "Mana is the second health bar",
        body: "Every throw costs mana and nothing gives it back except leech you do not have and a potion you would rather not drink. An Insight mercenary or a pair of Silkweave solves it permanently."
      },
      {
        head: "One point each in Valkyrie and Decoy",
        body: "Two bodies that are not you, for two points. The Valkyrie tanks and the Decoy pulls a pack off your back line; neither needs more than a point to do its job."
      },
      {
        head: "Do not build attack rating",
        body: "Lightning Fury and Charged Strike do not check it the usual way. Dexterity is for gear requirements, and every other point belongs in Vitality — a dead Amazon clears nothing."
      }
    ],
    levelIntro: "110 points by the end. The first eighteen levels are a bow and a lot of patience; this is the order that gets you to Charged Strike without wasting points.",
    levels: [
      {
        band: "1–5",
        take: "Magic Arrow 1 and Jab 1, then Power Strike every level.",
        skip: "Inner Sight, Critical Strike, Fire Arrow, Cold Arrow.",
        why: "A bow with Magic Arrow is how you kill things until 6; Power Strike is the first javelin synergy you will actually keep."
      },
      {
        band: "6–11",
        take: "Poison Javelin 1 and Lightning Bolt 1 at 6, Dodge 1, then Power Strike.",
        skip: "Multiple Shot, Exploding Arrow, Slow Missiles.",
        why: "Poison Javelin opens Lightning Bolt and Plague Javelin, which are the prerequisites for Lightning Fury."
      },
      {
        band: "12–17",
        take: "Power Strike toward 10, Avoid 1 at 12.",
        skip: "Impale, Fend, Guided Arrow, Ice Arrow.",
        why: "Power Strike is a Lightning Fury synergy as well as your damage now; the melee javelin skills are dead ends."
      },
      {
        band: "18–23",
        take: "Charged Strike 1 at 18 and max it. Plague Javelin 1 for the Fury prerequisite.",
        skip: "Lightning Strike, Strafe, Immolation Arrow, Penetrate.",
        why: "Charged Strike is your boss damage for the rest of the game and it is cheap at this level."
      },
      {
        band: "24–29",
        take: "Decoy 1 and Evade 1, then keep stacking Charged Strike and Lightning Bolt.",
        skip: "Fend, Strafe, Freezing Arrow.",
        why: "The two defensive one-pointers are all the survivability the build gets; everything else is damage."
      },
      {
        band: "30+",
        take: "Lightning Fury 1 at 30 and max it, Pierce 1, Valkyrie 1, then Power Strike and Lightning Bolt to 20.",
        skip: "Lightning Strike, the bow tree entirely.",
        why: "Fury plus pierce is the clear; the synergies behind it are what make each bolt worth throwing."
      }
    ],
    opening: [
      "Magic Arrow (1)",
      "Jab (1)",
      "Power Strike (1)",
      "Poison Javelin (1) at 6",
      "Lightning Bolt (1)",
      "Dodge (1)",
      "Charged Strike (1) at 18",
      "Plague Javelin (1)",
      "Pierce (1)",
      "Lightning Fury (1) at 30"
    ],
    gearIntro: "One target-farmable unique javelin and a shopped shield is a Hell-viable Amazon. Nothing here needs a trade.",
    gear: [
      {
        slot: "Weapon",
        find: "Titan's Revenge — exceptional is fine and it drops from Nightmare Mephisto. Thunderstroke is the other option once you have one.",
        why: "+2 amazon skills, +2 javelin skills and replenishing quantity: the build's whole damage and its ammunition in one item."
      },
      {
        slot: "Shield",
        find: "Spirit (Tal Thul Ort Amn) in a Monarch once you have 156 Strength; Rhyme or any +skills shield before that.",
        why: "+2 skills and FCR for Teleport later, and it is the cheapest +skills shield in the game."
      },
      {
        slot: "Helm",
        find: "Lore (Ort Sol), then a +javelin circlet or Harlequin Crest.",
        why: "Skills first; the Amazon has no other way to scale Lightning Fury's damage per bolt."
      },
      {
        slot: "Belt",
        find: "Razortail as soon as you can wear it, then Thundergod's Vigor for the lightning absorb.",
        why: "Razortail's pierce is a direct multiplier on Lightning Fury; no other belt comes close for this build."
      },
      {
        slot: "Body armour",
        find: "Smoke (Nef Lum) or Treachery (Shael Thul Lem) while levelling; Enigma only once you are farming for it.",
        why: "Resistances and IAS. Enigma is a luxury, not the build — the character works in Smoke."
      },
      {
        slot: "Gloves, boots, jewellery",
        find: "2 javelin / 20 IAS gloves if you can shop or find them, boots with resistances or Gore Rider, and +skills or resistance rings.",
        why: "IAS on the gloves is throwing speed; everything else is the resistance hole the Amazon starts with."
      },
      {
        slot: "Mercenary",
        find: "Act 2 Nightmare Defensive (Holy Freeze) with Insight (Ral Tir Tal Sol), then Infinity if you ever build one.",
        why: "Meditation pays for the throws and Holy Freeze holds the pack inside the Fury bolts."
      },
      {
        slot: "Charms",
        find: "Javelin skillers, a Gheed's, resistance and life small charms, and a Crack of the Heavens sunder.",
        why: "The sunder is only half the answer to lightning immunes; the other half is -% enemy resistance."
      }
    ],
    avoid: [
      {
        name: "Splitting between bow and javelin",
        why: "They share the passive tree and nothing else. Ten points in Multiple Shot is ten points of javelin damage you do not have."
      },
      {
        name: "Impale and Fend",
        why: "Both are slow melee attacks on a character with no life and no shield block. They are the two worst skills on the class for solo play."
      },
      {
        name: "Investing in Poison Javelin",
        why: "It is a one-point prerequisite for Lightning Bolt and Plague Javelin. The poison build is a different character with different gear."
      },
      {
        name: "Dexterity for attack rating",
        why: "Lightning Fury and Charged Strike do not need it. Dexterity is for gear requirements; Vitality is for surviving the throw."
      }
    ],
    closing: "Take the Javazon first even if you want the bow build later — she is the character that finds the bow. The finished spread is on the build page, and the skill tree builder has all thirty skills with their real levels and prerequisites.",
    primaryBuild: "javazon"
  },
  Assassin: {
    cls: "Assassin",
    eyebrow: "Start here · Assassin",
    title: "So you want to be an Assassin",
    hook: [
      "You will put a trap on the floor and walk away, and the room will die behind you. The Assassin is the only class whose main skill is a turret: it works while you are moving, and it keeps working while you are running away.",
      "She is the cheapest caster in the game and the one with the highest ceiling. Two claws with +traps and a Spirit sword's worth of skills will clear Hell; two Mosaic claws will clear it faster than anything else in Resurrected. The gap between those two states is one of the longest farms in the game."
    ],
    archetypeIntro: "Traps first. The other two are real builds and both of them want specific items that a first character does not have.",
    archetypes: [
      {
        name: "The Lightning Trapper",
        tagline: "The room dies while you walk away.",
        fit: "First character · cheap · clears Hell",
        body: "Lightning Sentry at 24 for damage, Death Sentry at 30 for the corpses, Fire Blast for whatever survives. Cloak of Shadows blinds the pack so the traps can work. It is the cheapest Hell-clearer in the game after the Hammerdin and it never has to aim.",
        buildId: "trapper"
      },
      {
        name: "The Mosaic Assassin",
        tagline: "Two claws, every charge, no cooldowns.",
        fit: "Second character · two Mosaic claws",
        body: "Two Mosaic (Mal Gul Amn) claws keep martial arts charges from expiring, so Phoenix Strike and the elemental claws stack on top of each other forever. It is the strongest melee build in Resurrected and it does not exist until the runes do — Mal and Gul twice over is a farm, not a plan.",
        buildId: "mosaic"
      },
      {
        name: "The Kicker",
        tagline: "Dragon Talon and a boot.",
        fit: "Third character · no weapon needed",
        body: "Dragon Talon kicks with Crushing Blow and does not care what weapon you hold, so the build runs on boots, Stormlash and Gore Rider. It is a boss-killer with a crowd problem: fine against one target, slow against a room, and cheap to equip compared to the Mosaic.",
        buildId: "kicker"
      }
    ],
    focusTitle: "If you want to focus on traps",
    focusIntro: "Traps are damage over time that you place rather than cast. The build is about where you stand, not what you click.",
    focus: [
      {
        head: "Lightning Sentry is the damage, Death Sentry is the clear",
        body: "Lightning Sentry kills the first monster; Death Sentry turns that corpse into an explosion that kills the rest. A trapper with only lightning sentries clears a room one monster at a time — the corpse skill is the area clear."
      },
      {
        head: "Fire Blast is the single-target button",
        body: "It is the only fire trap that hits one target hard, and it is what you use on a boss or a lightning immune your mercenary cannot hold. One point early, more later, and never max it before the sentries."
      },
      {
        head: "Cloak of Shadows is your armour",
        body: "It blinds everything in a radius and drops their defence. A trapper with Cloak up is a trapper nothing walks toward; without it, you are a caster standing in the open with no shield."
      },
      {
        head: "Burst of Speed while levelling, Fade in Hell",
        body: "Trap laying speed comes from Increased Attack Speed, so Burst of Speed is a real damage skill early. Fade gives resistances and damage reduction, and by Hell the resistances are worth more than the speed."
      },
      {
        head: "Shadow Master is a second trapper",
        body: "One point plus skills gives you a shadow who lays her own traps and casts her own Cloak. She is not a tank and she will die, but she is free damage on every pack for the cost of one point."
      },
      {
        head: "Lightning immunes are the wall",
        body: "A sunder charm does not help here: traps are minions, and the charm only works on the skills of the character wearing it. Let Death Sentry explode the corpses around a lightning immune, since that blast is fire and physical, and let the mercenary finish what is left."
      }
    ],
    levelIntro: "110 points by the end. The trapper's first twenty levels are Fire Blast and a lot of walking; this is the order that gets to Lightning Sentry intact.",
    levels: [
      {
        band: "1–5",
        take: "Fire Blast 1, then Fire Blast every level.",
        skip: "Claw Mastery, Psychic Hammer, Tiger Strike, Dragon Talon.",
        why: "Fire Blast is the only trap that exists before level 6 and it is a genuinely good early skill."
      },
      {
        band: "6–11",
        take: "Shock Web 1, Wake of Fire 1 and Burst of Speed 1 at 6, then back into Fire Blast.",
        skip: "Blade Sentinel, Fists of Fire, Weapon Block.",
        why: "Wake of Fire is your area clear for the next eighteen levels; Shock Web is the prerequisite for everything lightning."
      },
      {
        band: "12–17",
        take: "Charged Bolt Sentry 1 at 12, Cloak of Shadows 1, then Wake of Fire and Charged Bolt Sentry alternately.",
        skip: "Cobra Strike, Dragon Claw, Wake of Inferno.",
        why: "Charged Bolt Sentry is the prerequisite and the synergy for Lightning Sentry; Cloak is the defence you do not otherwise have."
      },
      {
        band: "18–23",
        take: "Fade 1 at 18, then put everything into Charged Bolt Sentry and Wake of Fire.",
        skip: "Blade Fury, Shadow Warrior, Claws of Thunder, Dragon Tail.",
        why: "Lightning Sentry arrives at 24 and its damage is carried by the points you put in Charged Bolt Sentry now."
      },
      {
        band: "24–29",
        take: "Lightning Sentry 1 at 24 and max it. One point in Shadow Warrior if you want the prerequisite done early.",
        skip: "Wake of Inferno, Mind Blast beyond one point, Blades of Ice.",
        why: "This is the moment the character becomes a trapper: everything before it was the entrance fee."
      },
      {
        band: "30+",
        take: "Death Sentry 1 at 30 then max it, Shadow Master 1 at 30, then Fire Blast and Charged Bolt Sentry to 20.",
        skip: "Venom, Blade Shield, Phoenix Strike — those are the martial arts characters.",
        why: "Death Sentry's corpse explosion is the area clear and the reason a trapper can farm a full screen of monsters."
      }
    ],
    opening: [
      "Fire Blast (1)",
      "Fire Blast to 5",
      "Shock Web (1) at 6",
      "Wake of Fire (1)",
      "Burst of Speed (1)",
      "Charged Bolt Sentry (1) at 12",
      "Cloak of Shadows (1)",
      "Fade (1) at 18",
      "Lightning Sentry (1) at 24",
      "Death Sentry (1) at 30"
    ],
    gearIntro: "A trapper's gear is two claws with +traps and anything with resistances. Spirit in a sword and shield is the cheaper version and reaches the same +skills.",
    gear: [
      {
        slot: "Claws",
        find: "Two claws with +traps or +lightning sentry. Shopped claws from Anya in Hell are a legitimate endgame base; Bartuc's Cut-Throat if one drops.",
        why: "Trap damage is entirely +skills, and a claw with +3 traps is worth more than any rare with damage."
      },
      {
        slot: "Weapon and shield (budget)",
        find: "Spirit (Tal Thul Ort Amn) in a Crystal Sword plus Spirit in a Monarch — +4 skills for six runes.",
        why: "The cheapest route to the same +skills, with FCR for Teleport if you ever get Enigma."
      },
      {
        slot: "Helm",
        find: "Lore (Ort Sol), then a +traps circlet or Harlequin Crest.",
        why: "Every +skill point is trap damage on every sentry you own."
      },
      {
        slot: "Body armour",
        find: "Stealth (Tal Eth) while levelling, Treachery (Shael Thul Lem) once you can make it, Smoke (Nef Lum) if resistances are the problem.",
        why: "Treachery's Fade proc is free resistance and damage reduction, and its IAS speeds up trap laying."
      },
      {
        slot: "Rings and amulet",
        find: "+traps or +skills amulet, resistance rings, and FCR if you are heading for Enigma.",
        why: "There is no breakpoint to chase for traps; raw +skills and survivability are the whole slot."
      },
      {
        slot: "Boots, belt, gloves",
        find: "Any boots with resistances, a resistance belt, and gloves with IAS or +skills.",
        why: "Trap laying is an animation modified by IAS, so gloves and belt IAS are real damage while levelling."
      },
      {
        slot: "Mercenary",
        find: "Act 2 Nightmare Defensive (Holy Freeze) with Insight (Ral Tir Tal Sol), then an Infinity if you ever build one.",
        why: "Meditation pays for the sentries and Holy Freeze holds the pack still inside your trap field."
      },
      {
        slot: "Charms",
        find: "Trap skillers, a Gheed's and resistance small charms. Skip the sunder: it does not work on traps.",
        why: "A sunder charm only works on the skills of the character wearing it, and traps count as minions, so the slot is better spent on skills and resistances."
      }
    ],
    avoid: [
      {
        name: "Splitting into martial arts",
        why: "Traps and charges are two different characters. Ten points in Tiger Strike is ten points of trap damage you do not have."
      },
      {
        name: "Maxing Fire Blast first",
        why: "It is a single-target fallback, not the clear. Lightning Sentry and Death Sentry come first, every time."
      },
      {
        name: "Points in Claw Mastery",
        why: "A trapper holds claws for the +skills, not for the damage. Claw Mastery does nothing for a sentry."
      },
      {
        name: "Mind Blast on everything",
        why: "It converts monsters instead of killing them, and a trapper needs corpses. One point for emergencies, not a rotation."
      }
    ],
    closing: "Take the Lightning Trapper first — she clears Hell on shopped claws and she is the character that finds the Mals for the Mosaic. The finished spread is on the build page, and the skill tree builder has all thirty skills with their real levels and prerequisites.",
    primaryBuild: "trapper"
  },
  Barbarian: {
    cls: "Barbarian",
    eyebrow: "Start here · Barbarian",
    title: "So you want to be a Barbarian",
    hook: [
      "Your first twenty levels are one weapon and a lot of walking. The Barbarian is the only class whose best defensive skill is also his best party skill, and the only one who cannot be killed by a mana burn.",
      "He is the most forgiving melee class in the game and the most gear-dependent: Whirlwind with an elite weapon clears Hell, Whirlwind with a normal one clears the Blood Moor. He is also the best gold-finder in Resurrected by a wide margin, which is why so many solo players end up with one parked at Travincal."
    ],
    archetypeIntro: "Three builds that share almost nothing but the warcries. The first two are the ones this site would run solo; the third is for players who already have a weapon.",
    archetypes: [
      {
        name: "The Whirlwind Barbarian",
        tagline: "One spin and the pack is behind you.",
        fit: "First character · needs one weapon · clears Hell",
        body: "Whirlwind at 30 hits everything you pass through, with Battle Orders doubling your life and mana in the background. The build wants exactly one thing: a fast, high-damage elite weapon. Everything else — leech, resistances, Battle Orders — is findable.",
        buildId: "whirlwind"
      },
      {
        name: "The Travincal Gold Barb",
        tagline: "Hork the council, buy the runes.",
        fit: "Second character · solo gold and runes",
        body: "A Whirlwind or Berserk variant built around Find Item, gold find and the Travincal council. It is not a Hell-clearing character, it is a money printer: three council members, a hork, and a gamble session that turns gold into a Stone of Jordan.",
        buildId: "trav-barb"
      },
      {
        name: "The Berserker",
        tagline: "Magic damage in a melee body.",
        fit: "Third character · wants to one-shot everything",
        body: "Berserk converts your physical damage to magic, which ignores almost every immunity and most armour, at the cost of your defence while you swing. With Grief it deletes single targets faster than anything else a Barbarian has; without it, it is a slower Whirlwind that takes more damage.",
        buildId: "berserker"
      }
    ],
    focusTitle: "If you want to focus on whirlwind",
    focusIntro: "Whirlwind is a movement skill with a damage component. Once that clicks, the build explains itself.",
    focus: [
      {
        head: "Battle Orders before damage",
        body: "Twenty points in Battle Orders is 100% more life and mana for the whole party, and it is the single strongest skill on the class. A Barbarian with Battle Orders and a bad weapon survives Hell; the reverse does not."
      },
      {
        head: "Only the weapon's speed counts",
        body: "Whirlwind's breakpoint comes from your weapon, not from off-weapon IAS. Treachery, IAS jewels and Highlord's Wrath do nothing for the spin — a faster base or a Shael in the weapon does."
      },
      {
        head: "Spin through packs, not at them",
        body: "Whirlwind hits what you pass through on the way to the click. Click past the pack, not on it: two passes through the same group is double damage, and standing still after a spin is how a Barbarian dies."
      },
      {
        head: "One mana leech ring is the whole mana pool",
        body: "Whirlwind costs mana per hit and leeches it back. A single ring with 3–6% mana leech means you never think about mana again; without one, Battle Orders is a potion budget."
      },
      {
        head: "Lawbringer is a second weapon, not a second build",
        body: "In the off hand, Lawbringer (Amn Lem Ko) casts Decrepify and does triple damage to undead, which is most of Act 5 and every skeleton in the game. Dual-wield it with your damage weapon and Hell gets noticeably shorter."
      },
      {
        head: "Find Item is free money",
        body: "One point in Find Item plus Battle Orders prerequisites turns every champion corpse into a second roll. Even at low percentages it is the best return on a point that exists for a solo player."
      }
    ],
    levelIntro: "110 points by the end. The Barbarian's first thirty levels are the hardest part of the character; this is the order that survives them.",
    levels: [
      {
        band: "1–5",
        take: "Bash 1, your weapon mastery 1, Howl 1.",
        skip: "Leap, Find Potion, Throwing Mastery, Double Swing.",
        why: "Bash is the only attack that does anything before level 6, and the mastery multiplies every swing you will ever make."
      },
      {
        band: "6–11",
        take: "Shout 1 and Leap 1 at 6, then points into your mastery.",
        skip: "Taunt, Double Throw, Increased Stamina.",
        why: "Shout opens Battle Orders at 24 and Leap opens Leap Attack at 18, which is the Whirlwind prerequisite chain."
      },
      {
        band: "12–17",
        take: "Stun 1 at 12, then mastery and Bash.",
        skip: "Double Swing, Find Item until 12 is spent, Iron Skin.",
        why: "Stun opens Concentrate at 18; everything else in the combat tree leads somewhere you are not going."
      },
      {
        band: "18–23",
        take: "Concentrate 1 and Leap Attack 1 at 18, then save points for Battle Orders.",
        skip: "Frenzy, Grim Ward, Natural Resistance.",
        why: "These two are the Whirlwind prerequisites. Every point spent elsewhere delays the only skill that clears Hell."
      },
      {
        band: "24–29",
        take: "Battle Orders 1 at 24 and max it; Increased Speed 1 at 24.",
        skip: "War Cry, Battle Command until 30, Find Item beyond one point.",
        why: "Battle Orders is the build's defence, its mana pool and its party value all at once."
      },
      {
        band: "30+",
        take: "Whirlwind 1 at 30 and max it, then Battle Command 1, Natural Resistance 1, Iron Skin 1, Find Item 1, and spare points into your mastery.",
        skip: "Berserk unless you are building the Berserker, Frenzy always.",
        why: "Whirlwind is the damage; the one-pointers around it are the survivability that lets you use it."
      }
    ],
    opening: [
      "Bash (1)",
      "Weapon mastery (1)",
      "Howl (1)",
      "Shout (1) at 6",
      "Leap (1)",
      "Stun (1) at 12",
      "Concentrate (1) at 18",
      "Leap Attack (1)",
      "Battle Orders (1) at 24",
      "Whirlwind (1) at 30"
    ],
    gearIntro: "One weapon and a leech ring is the build. Everything else is life, resistances and enough attack rating to not miss.",
    gear: [
      {
        slot: "Weapon",
        find: "The best fast elite two-hander you can find: an Oath (Shael Pul Mal Lum) in an ethereal base is the standard solo answer, Grief (Eth Tir Lo Mal Ral) in a Phase Blade is the endgame one.",
        why: "Whirlwind's damage and speed both come from the weapon; there is no other slot that fixes a bad one."
      },
      {
        slot: "Off hand",
        find: "A second weapon — Lawbringer (Amn Lem Ko) in a one-hand sword for the Decrepify and the undead damage.",
        why: "Dual-wield Whirlwind hits with both weapons, and Lawbringer's curse is a damage multiplier for the whole fight."
      },
      {
        slot: "Helm",
        find: "Arreat's Face when it drops, Lore (Ort Sol) or any +skills barb helm until then.",
        why: "Arreat's is +2 skills, resistances, life leech and attack rating in one slot."
      },
      {
        slot: "Body armour",
        find: "Lionheart (Hel Lum Fal) or Smoke (Nef Lum); Duress (Shael Um Thul) once you have an Um.",
        why: "Resistances and life. Do not build Treachery for the IAS — Whirlwind ignores off-weapon speed."
      },
      {
        slot: "Rings and amulet",
        find: "One mana leech ring, one life leech or resistance ring, and an Angelic ring and amulet for the attack rating set bonus.",
        why: "Whirlwind still rolls to hit; missing half your spins is the most common quiet failure of the build."
      },
      {
        slot: "Boots, belt, gloves",
        find: "Gore Rider for Crushing Blow, String of Ears or a resistance belt, Laying of Hands or Bloodfist.",
        why: "Crushing Blow is how a melee character kills a Hell boss before the potions run out."
      },
      {
        slot: "Mercenary",
        find: "Act 2 Nightmare Offensive (Might) with an Obedience or Insight polearm, then Treachery.",
        why: "Might multiplies your weapon damage, which is the only damage stat a Whirlwind Barbarian has."
      },
      {
        slot: "Charms",
        find: "Combat skillers, a Gheed's, max damage and attack rating small charms, and a Bone Break sunder for physical immunes.",
        why: "Physical immunes are the one wall the build cannot spin through without a sunder or a mercenary."
      }
    ],
    avoid: [
      {
        name: "Off-weapon Increased Attack Speed",
        why: "Treachery, IAS jewels and Highlord's do nothing for Whirlwind. The weapon's speed is the entire breakpoint."
      },
      {
        name: "Building a shield Barbarian by accident",
        why: "Whirlwind with a shield is a different, weaker character. If you want a shield, you want the Berserker or a Paladin."
      },
      {
        name: "Splitting into Berserk and Whirlwind",
        why: "They are two builds with two different weapons. Ten points in each is a Barbarian who does neither well."
      },
      {
        name: "Points in Dexterity for attack rating",
        why: "Angelic jewellery and a point in your mastery give far more attack rating per point than Dexterity does. Vitality keeps you alive."
      }
    ],
    closing: "Take the Whirlwind Barbarian first — he is the character that finds the gold, the runes and the second weapon. The finished spread is on the build page, and the skill tree builder has all thirty skills with their real levels and prerequisites.",
    primaryBuild: "whirlwind"
  },
  Druid: {
    cls: "Druid",
    eyebrow: "Start here · Druid",
    title: "So you want to be a Druid",
    hook: [
      "You will become a wolf in the Blood Moor, and then you will discover that a wolf with a cracked axe is not a build. The Druid is three characters sharing one skill tree, and the first choice you make is which of the three you are.",
      "He is the class with the most bodies and the fewest hit points to spare: spirits that die, wolves that die, a bear that dies, and a shape that has to be re-cast every time you are killed out of it. What he has that nobody else does is a full second health bar in wolf form and a free, permanent tank."
    ],
    archetypeIntro: "Shapeshifting, wind, or summons. The first is the one that works without gear, the second is the one that clears Hell, and the third is the one that needs the most patience.",
    archetypes: [
      {
        name: "The Fury Druid",
        tagline: "A wolf, five swings, and no mana.",
        fit: "First character · no mana · clears Hell",
        body: "Werewolf and Lycanthropy for life, Fury at 30 for the damage, and a fast two-hander to carry it. Fury hits five times a swing and leeches it all back, so the build has no mana problem and no potion habit. It is the cheapest melee character in the game to get into Hell.",
        buildId: "fury-druid"
      },
      {
        name: "The Wind Druid",
        tagline: "Tornado is physical. Nobody expects that.",
        fit: "Second character · casters who want to be safe",
        body: "Tornado for damage, Hurricane for the slow and the area, Cyclone Armor for elemental absorption and Oak Sage for life. Tornado does physical damage, so the usual caster immunities do not apply — what does apply is that Tornado has to be aimed by walking, exactly like a hammer.",
        buildId: "wind-druid"
      },
      {
        name: "The Summoner",
        tagline: "A bear, a pack, and two spirits.",
        fit: "Third character · slow, safe, patient",
        body: "Grizzly at 30, dire wolves behind it, Oak Sage and Heart of Wolverine on the ground. Nothing in the build needs a weapon and nothing in it is fast: the zoo kills at its own pace and you follow it around. It is the safest Druid and the slowest, and it falls off in Hell without +skills.",
        buildId: "zoo-druid"
      }
    ],
    focusTitle: "If you want to focus on shapeshifting",
    focusIntro: "The wereform is a different character sheet: no mana, no casting, and a life pool that doubles. These are the rules it plays by.",
    focus: [
      {
        head: "Werewolf or Werebear, never both",
        body: "Werewolf leads to Feral Rage, Rabies and Fury; Werebear leads to Maul, Shock Wave and Fire Claws. They are two separate builds that share Lycanthropy. Pick one at level 1 and do not come back."
      },
      {
        head: "Lycanthropy is your life bar",
        body: "It multiplies the life you have in form, and that multiplier is the difference between a wolf that survives a Hell pack and a wolf that dies in one. Max it before you finish Fury's prerequisites."
      },
      {
        head: "Only the weapon's speed counts",
        body: "In wereform, Faster Hit Recovery and Increased Attack Speed on your armour are ignored — the weapon's own speed is the whole breakpoint. A fast base beats a higher-damage slow one, and Treachery's 45% IAS does nothing for you in form."
      },
      {
        head: "Pick one spirit and expect to recast it",
        body: "Oak Sage is life and Heart of Wolverine is damage; both die to the first fireball in the room. One point in the spirit and its prerequisite is enough — the points belong in the form, and the spirit is a buff you re-cast between packs."
      },
      {
        head: "Feral Rage is your leech",
        body: "Three charges of Feral Rage give you life steal and run speed, and Fury refreshes them. It is the reason the build needs no Life Tap, no Dracul's and no potions after level 30."
      },
      {
        head: "One point in Cyclone Armor is real defence",
        body: "It absorbs elemental damage in any form, and elemental damage is what kills melee in Hell. Arctic Blast is the tax; the point after it is the best single defensive point a Fury Druid can spend."
      }
    ],
    levelIntro: "110 points by the end. This is the order a solo Fury Druid spends them, and the branches that look good at level 20 and are not.",
    levels: [
      {
        band: "1–5",
        take: "Werewolf 1, Lycanthropy 1, then Lycanthropy every level.",
        skip: "Raven, Poison Creeper, Firestorm, Oak Sage until 6.",
        why: "The form plus the life multiplier is the only thing that makes a level-5 Druid able to fight; the elemental tree is a different character."
      },
      {
        band: "6–11",
        take: "Oak Sage 1 at 6, then Werewolf and Lycanthropy alternately.",
        skip: "Werebear, Molten Boulder, Arctic Blast.",
        why: "One spirit is a free buff for the whole game; a second point in it is a point Fury does not get."
      },
      {
        band: "12–17",
        take: "Feral Rage 1 at 12, then Lycanthropy to 20.",
        skip: "Maul, Rabies until 18, Carrion Vine.",
        why: "Feral Rage is your sustain from here on: three charges before every pack and you never need a potion again."
      },
      {
        band: "18–23",
        take: "Rabies 1 at 18 (Fury needs it), Werewolf to 10, spare points into Feral Rage.",
        skip: "Fire Claws, Shock Wave, Hunger, Summon Dire Wolf.",
        why: "Rabies is a prerequisite you will never cast; the points around it are what make Fury hit."
      },
      {
        band: "24–29",
        take: "Finish Lycanthropy, Arctic Blast 1 and Cyclone Armor 1 for the elemental absorb.",
        skip: "Grizzly, Spirit of Barbs, Armageddon.",
        why: "Hell is where elemental damage starts arriving in volleys, and Cyclone Armor is the cheapest answer in the class."
      },
      {
        band: "30+",
        take: "Fury 1 at 30, then Fury every level to 20; then Werewolf and Feral Rage to 20, and spare points into Oak Sage.",
        skip: "Rabies beyond its single point, Fire Claws, the elemental tree.",
        why: "Fury is five hits per swing and every point is all five of them."
      }
    ],
    opening: [
      "Werewolf (1)",
      "Lycanthropy (1)",
      "Lycanthropy to 5",
      "Oak Sage (1) at 6",
      "Feral Rage (1) at 12",
      "Lycanthropy to 20",
      "Rabies (1) at 18",
      "Werewolf to 10",
      "Cyclone Armor (1)",
      "Fury (1) at 30"
    ],
    gearIntro: "The Fury Druid needs exactly one good item — a fast two-handed weapon — and everything else is life, resistances and leech.",
    gear: [
      {
        slot: "Weapon",
        find: "The fastest elite two-hander you can find: Ribcracker upgraded, a Tomb Reaver, or Oath (Shael Pul Mal Lum) in an ethereal base.",
        why: "Fury's damage is five hits of your weapon damage, so base speed and average damage are the only two numbers that matter."
      },
      {
        slot: "Helm",
        find: "Jalal's Mane when it drops, Lore (Ort Sol) until then, or any +skills pelt.",
        why: "Jalal's is +2 shapeshifting with resistances and Strength; nothing else in the slot comes close for the price."
      },
      {
        slot: "Body armour",
        find: "Lionheart (Hel Lum Fal) or Smoke (Nef Lum); Duress (Shael Um Thul) once you have an Um.",
        why: "Resistances and life. Do not build Treachery for the IAS — it does nothing in wereform."
      },
      {
        slot: "Gloves",
        find: "Laying of Hands, Bloodfist, or any gloves with life leech and resistances.",
        why: "The gloves slot cannot fix your weapon speed, so take survivability and demon damage instead."
      },
      {
        slot: "Boots and belt",
        find: "Gore Rider for Crushing Blow, or any boots with resistances; a String of Ears or a resistance belt.",
        why: "Crushing Blow is the only way a Fury Druid kills a Hell boss in reasonable time."
      },
      {
        slot: "Rings and amulet",
        find: "Raven Frost for Cannot Be Frozen, plus leech, life and resistances. A +shapeshifting amulet is cheap.",
        why: "Being frozen in wereform is a death sentence; Raven Frost is the cheapest fix in the game."
      },
      {
        slot: "Mercenary",
        find: "Act 2 Nightmare Offensive (Might) with Insight or an Obedience polearm, then Treachery.",
        why: "Might multiplies your weapon damage, which is the only damage stat Fury has."
      },
      {
        slot: "Charms",
        find: "Shapeshifting skillers, a Gheed's, and life or resistance small charms. A Bone Break sunder if you meet a physical immune.",
        why: "Physical immunes exist and Fury has no answer to them without a sunder or a mercenary."
      }
    ],
    avoid: [
      {
        name: "Maxing the spirit",
        why: "Oak Sage and Heart of Wolverine die to everything. Twenty points in a buff that is on the floor half the time is twenty points Fury does not have."
      },
      {
        name: "Off-weapon IAS",
        why: "Treachery, IAS jewels and Bloodfist do nothing for a wereform's attack speed. The weapon's base speed is the whole breakpoint."
      },
      {
        name: "Werebear and Werewolf together",
        why: "They are separate builds that share one prerequisite. A Druid with points in both is a Druid with a weaker version of each."
      },
      {
        name: "Levelling in the elemental tree",
        why: "Firestorm and Arctic Blast are slow, mana-hungry and do not become Tornado until 24. Take the wolf and respec later if you want wind."
      }
    ],
    closing: "Take the Fury Druid first — he needs one weapon, no mana and no trades, and he is the character that finds the gear for the Wind Druid. The finished spread is on the build page, and the skill tree builder has all thirty skills with their real levels and prerequisites.",
    primaryBuild: "fury-druid"
  },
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
        buildId: "bone-necro"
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
  },
  Paladin: {
    cls: "Paladin",
    eyebrow: "Start here · Paladin",
    title: "So you want to be a Paladin",
    hook: [
      "You will spend your first seventeen levels hitting things with a scepter and wondering why everyone calls this the strongest class in the game. Then Blessed Hammer unlocks at 18 and the answer arrives all at once.",
      "The Paladin is the class with the fewest dead ends. His best build needs no weapon, his auras make a bad character survivable, and he has an answer for almost every immunity in the game. He is also the slowest to start and the most dependent on one skill being at the right level at the right time."
    ],
    archetypeIntro: "Three builds, and the first two are the only ones this site would recommend to someone with no gear and no trades. Pick the hammer if you want to clear Hell; pick the smiter if you already have a Grief or a taste for Ubers.",
    archetypes: [
      {
        name: "The Hammerdin",
        tagline: "A spiral of hammers and no weapon.",
        fit: "First character · clears Hell · no weapon needed",
        body: "Blessed Hammer at 18, Concentration behind it, and two Spirits in your hands. Magic damage skips almost every immunity in the game and the hammers are an area attack, so the build clears rooms it never has to aim at. It is the most reliable solo character in Resurrected and the least interesting to play for exactly that reason.",
        buildId: "hammerdin"
      },
      {
        name: "The Smiter",
        tagline: "Crushing Blow, and it cannot miss.",
        fit: "Second character · Uber Tristram",
        body: "Smite always hits and carries Crushing Blow, so the damage comes from the shield and the boots rather than the weapon. Black in a club is enough to start; Grief and Exile finish it. This is the character that kills the Ubers, and it is cheap to build badly and well.",
        buildId: "smiter"
      },
      {
        name: "The Zealot",
        tagline: "Five swings and Fanaticism.",
        fit: "Third character · wants a real weapon",
        body: "Zeal with Fanaticism and Sacrifice behind it: the highest single-target melee damage a Paladin has, and the most gear-hungry. Without a good weapon it is a worse Hammerdin; with Grief it deletes bosses faster than anything else here.",
        buildId: "zealot"
      }
    ],
    focusTitle: "If you want to focus on hammers",
    focusIntro: "The Hammerdin is a positioning build pretending to be a damage build. These are the things that actually decide whether it works.",
    focus: [
      {
        head: "Concentration is the damage aura",
        body: "Blessed Hammer scales with Concentration while it is active and with Blessed Aim and Vigor as synergies. Fanaticism does nothing for it. The aura is not a buff you keep up out of habit — it is half the build."
      },
      {
        head: "Aiming is walking",
        body: "Hammers leave you on a spiral rather than flying where you look. Walk so the pack sits on the arc instead of chasing it with the mouse — a Hammerdin who runs at the monster is a Hammerdin doing no damage."
      },
      {
        head: "Holy Shield is one point and it is mandatory",
        body: "Block chance and defence from a single point, refreshed every few minutes. A Paladin without Holy Shield is a caster with no shield; with it, he is the only caster who can stand in a pack."
      },
      {
        head: "Faster Cast Rate, not attack speed",
        body: "75% is the point where the build stops feeling sluggish and 125% is what a finished Hammerdin wears. Two Spirits, a Vipermagi and a couple of FCR rings get you most of the way there with no trade at all."
      },
      {
        head: "Redemption is your potion belt",
        body: "One point at 30 eats the corpses around you and refills life and mana from them. It is the reason a Hammerdin can clear a room and walk into the next one without drinking anything."
      },
      {
        head: "The mercenary is your mana battery",
        body: "Act 2 Nightmare Defensive with Insight. Holy Freeze keeps the pack off your back and Meditation means you never stop casting — and a Hammerdin who stops casting is a Hammerdin doing nothing."
      }
    ],
    levelIntro: "110 points by the end. The first seventeen levels are the hard part; this is the order that gets through them and then turns into a Hammerdin.",
    levels: [
      {
        band: "1–5",
        take: "Might 1, Sacrifice 1, then save points for Holy Fire at 6.",
        skip: "Prayer, Resist Fire, Defiance, Smite beyond one point.",
        why: "Holy Fire at level 6 is the only thing that makes the early acts tolerable, and it needs Might as a prerequisite anyway."
      },
      {
        band: "6–11",
        take: "Holy Fire 1, Holy Bolt 1 (the hammer prerequisite), then points into Holy Fire.",
        skip: "Thorns, Charge, Blessed Aim until 12.",
        why: "Holy Fire plus Sacrifice carries you to 18 faster than any other Paladin opening; Holy Bolt is a tax you pay now and never use."
      },
      {
        band: "12–17",
        take: "Zeal 1, Blessed Aim 1, then keep Holy Fire alive with spare points.",
        skip: "Vengeance, Conversion, Meditation.",
        why: "Blessed Aim opens Concentration at 18, which is the aura the entire build stands on."
      },
      {
        band: "18–23",
        take: "Blessed Hammer 1 and Concentration 1 at 18, then Blessed Hammer every level.",
        skip: "Holy Freeze, Sanctuary, Fist of the Heavens.",
        why: "This is the moment the character starts working; every point not in the hammer from here is a point of damage you do not have."
      },
      {
        band: "24–29",
        take: "Holy Shield 1 at 24, Prayer 1 and Cleansing 1 and Vigor 1 as the path to Redemption, then back to the hammer.",
        skip: "Conviction, Fanaticism, Conversion.",
        why: "Holy Shield is survivability for one point and Vigor is the only movement speed a Paladin gets before Enigma."
      },
      {
        band: "30+",
        take: "Redemption 1 at 30, then finish Blessed Hammer, Blessed Aim and Vigor to 20, then Concentration.",
        skip: "Fanaticism unless you are building the Zealot, Conviction always.",
        why: "The two synergies multiply the hammer and Redemption removes the need to carry potions."
      }
    ],
    opening: [
      "Might (1)",
      "Sacrifice (1)",
      "Holy Fire (1) at 6",
      "Holy Bolt (1 — the hammer prerequisite)",
      "Zeal (1) at 12",
      "Blessed Aim (1)",
      "Blessed Hammer (1) at 18",
      "Concentration (1)",
      "Holy Shield (1) at 24",
      "Blessed Hammer to 20"
    ],
    gearIntro: "A Hammerdin can shop most of his gear. Two Spirits, a Lore and a handful of Faster Cast Rate rings is a Hell-viable character, and none of it needs a trade.",
    gear: [
      {
        slot: "Weapon",
        find: "Spirit (Tal Thul Ort Amn) in a four-socket Crystal Sword. A white one from Normal cows plus Larzuk is the standard base.",
        why: "+2 skills and 25–35% FCR, and the hammer does not care about weapon damage at all."
      },
      {
        slot: "Shield",
        find: "Spirit in a Monarch (156 Strength) as soon as you can wear it; Ancient's Pledge before that.",
        why: "The second Spirit is another +2 skills and brings you to the 75% FCR breakpoint on its own."
      },
      {
        slot: "Helm",
        find: "Lore (Ort Sol), then a Harlequin Crest or a +2 paladin skill circlet.",
        why: "Cheap skills; Shako is the best generic helm in the game and it drops from Nightmare Mephisto."
      },
      {
        slot: "Body armour",
        find: "Stealth (Tal Eth) until Skin of the Vipermagi, then Smoke (Nef Lum) for Hell resistances.",
        why: "Stealth's FCR stacks with the Spirits; Vipermagi is +1 skills, 30–50% resistance and more FCR."
      },
      {
        slot: "Rings and amulet",
        find: "FCR rings and an FCR amulet to 75%, then push for 125%. Add resistances and life where you can.",
        why: "The 125% breakpoint is nine frames; the difference is felt in every single pack."
      },
      {
        slot: "Boots, belt, gloves",
        find: "War Traveler or any boots with life and resistance, a resistance belt, Magefist or Bloodfist.",
        why: "None of these slots do damage for a Hammerdin, so every affix is survivability or FCR."
      },
      {
        slot: "Mercenary",
        find: "Act 2 Nightmare Defensive (Holy Freeze) with Insight (Ral Tir Tal Sol), then Treachery.",
        why: "Meditation pays for the hammers and Holy Freeze keeps monsters out of the spiral."
      },
      {
        slot: "Charms",
        find: "Combat skillers, a Gheed's, resistance and life small charms. A Black Cleft sunder is optional — hammers rarely need it.",
        why: "Magic damage is the least resisted damage type in the game, which is why the build has no immunity problem."
      }
    ],
    avoid: [
      {
        name: "Fanaticism on a Hammerdin",
        why: "It is the best aura in the game for a Zealot and completely useless for Blessed Hammer. Concentration is the damage aura."
      },
      {
        name: "Splitting points into Zeal",
        why: "Zeal without Fanaticism and a real weapon is a slower hammer with a smaller area. One build at a time."
      },
      {
        name: "Conviction",
        why: "It lowers fire, cold and lightning resistance. A Hammerdin does magic damage; there is nothing to lower."
      },
      {
        name: "Levelling with hammers before 18",
        why: "You cannot. Holy Fire and Sacrifice are the bridge, and the Akara respec in Nightmare is there for whatever you spent to cross it."
      }
    ],
    closing: "Start with the Hammerdin even if you want the Smiter later — he is the character that finds the Grief. The finished spread is on the build page, and the skill tree builder has all thirty skills with their real levels and prerequisites.",
    primaryBuild: "hammerdin"
  },
  Sorceress: {
    cls: "Sorceress",
    eyebrow: "Start here · Sorceress",
    title: "So you want to be a Sorceress",
    hook: [
      "You will die to a Fallen with a stick, because you put every point into Energy and nothing into life. No class punishes that harder, and none rewards planning more.",
      "She is also the best first character in the game. Teleport skips content, Static Field takes a percentage of a boss rather than a number, and three elements mean there is always an answer to an immunity. The catch is that she has no life, no armour and no way to take a hit — everything she does has to happen before the monster arrives."
    ],
    archetypeIntro: "Three elements, three characters. Cold is the safe solo pick, lightning is the fast one once it has the runes, and fire is the one that teaches you to aim.",
    archetypes: [
      {
        name: "The Blizzard Sorceress",
        tagline: "The safest Hell clear in the game.",
        fit: "First character · fewest immunities",
        body: "Blizzard at 24 with Cold Mastery behind it. Cold has the fewest immunes in Hell, the damage is area-wide and it never checks attack rating, and the whole build runs on Spirit, Lore and two FCR rings. She is slower than lightning and she is the character that finds the gear the others need.",
        buildId: "blizzard"
      },
      {
        name: "The Nova Sorceress",
        tagline: "Everything in the room, at once.",
        fit: "Second character · wants one runeword",
        body: "Nova around you, Energy Shield on you, and Infinity on the mercenary to strip lightning resistance. Once those exist it clears faster than anything else in the game; before them it is miserable, because without -% enemy lightning resistance the immune monsters simply stand in the nova.",
        buildId: "nova"
      },
      {
        name: "The Fire Sorceress",
        tagline: "Meteor, and a corridor.",
        fit: "Third character · you like big numbers",
        body: "Fire Ball for the small things, Meteor for the doorway, Fire Wall for anything that walks at you in a line. Fire has the highest damage in the tree and the most blocked — Act 4 is full of fire immunes — but with a Flame Rift sunder it farms areas the cold build cannot.",
        buildId: "fire-sorc"
      }
    ],
    focusTitle: "If you want to focus on cold",
    focusIntro: "Cold is the recommended start. These are the things that decide whether the character walks into Hell or feeds the Blood Moor.",
    focus: [
      {
        head: "One element until you have gear",
        body: "A Sorceress who splits fire and cold has two weak spells and no mastery. Pick one tree, take its mastery, and let the mercenary and a sunder charm handle whatever is immune to you."
      },
      {
        head: "Cold Mastery is damage, not utility",
        body: "It lowers enemy cold resistance, which is the only stat that still matters once Blizzard is maxed. Points here beat points in Ice Bolt, and a sunder charm does not replace it — a sunder only takes an immune monster down to 95%."
      },
      {
        head: "Faster Cast Rate is your attack speed",
        body: "Blizzard has a cast delay, so FCR buys you Teleport and the spells between casts. 63% is the first stop where the character stops feeling slow; 105% is where a finished Sorceress lives."
      },
      {
        head: "Static Field is the boss button",
        body: "It takes a percentage of a monster's life instead of a flat number, so a handful of casts at the start of a fight does more than the next twenty Blizzards. It stops at a floor, which is what the mercenary and the last few casts are for."
      },
      {
        head: "Teleport is the build",
        body: "It is a defensive spell, not a travel spell: cast, look, cast again. A Sorceress who walks is a Sorceress who dies in a corridor in Act 3 with a pack behind her."
      },
      {
        head: "The mercenary is the front line",
        body: "Act 2 Nightmare Defensive with Insight ends your mana problem and slows whatever is chasing you. Treachery later, because a dead mercenary is a dead Sorceress ten seconds afterwards."
      }
    ],
    levelIntro: "110 points by the end. This is the order a solo cold Sorceress spends them, and the tempting branches to leave alone.",
    levels: [
      {
        band: "1–5",
        take: "Fire Bolt 1, Warmth 1, then Ice Bolt 1 for a cold spell to grow into.",
        skip: "Charged Bolt, Inferno, Frozen Armor beyond one point.",
        why: "Warmth at one point pays for itself by level 10, and Fire Bolt is the only thing that kills anything before the cold tree opens."
      },
      {
        band: "6–11",
        take: "Frost Nova 1, Ice Blast 1 at 6, then Ice Blast and Ice Bolt as your damage.",
        skip: "Shiver Armor, Static Field beyond one point, Glacial Spike until 18.",
        why: "Ice Blast is the spell that carries you from the Jail to the Arcane Sanctuary; Frost Nova is its prerequisite and a panic button."
      },
      {
        band: "12–17",
        take: "Ice Blast every level, Static Field 1 when you have a spare point.",
        skip: "Blaze, Fire Wall, Enchant, Energy Shield.",
        why: "Static Field is the only lightning a cold Sorceress ever needs, and it halves boss fights."
      },
      {
        band: "18–23",
        take: "Glacial Spike 1 for the prerequisite, Teleport 1 at 18, then back into Ice Blast.",
        skip: "Fire Ball, Meteor, Thunder Storm, Chilling Armor.",
        why: "Teleport at 18 changes how the rest of the game is played; the mana cost is a problem Insight solves three acts later."
      },
      {
        band: "24–29",
        take: "Blizzard 1 at 24, then Blizzard every level. Shiver Armor 1 for the defence.",
        skip: "Chilling Armor until Cold Mastery is done, Frozen Orb while Blizzard is unfinished.",
        why: "Blizzard is the build. Nothing else in the tree competes for a point until it is maxed."
      },
      {
        band: "30+",
        take: "Cold Mastery to 10–12, then Ice Bolt, Ice Blast and Glacial Spike to 20 as Blizzard synergies, then spare points into Cold Mastery and Shiver Armor.",
        skip: "Frozen Orb, Energy Shield — those belong to other characters.",
        why: "Cold Mastery multiplies every point of Blizzard damage; the synergies are the second multiplier and they come after it."
      }
    ],
    opening: [
      "Fire Bolt (1)",
      "Warmth (1)",
      "Ice Bolt (1)",
      "Frost Nova (1) at 6",
      "Ice Blast (1)",
      "Static Field (1)",
      "Teleport (1) at 18",
      "Blizzard (1) at 24",
      "Blizzard to 20",
      "Cold Mastery to 10"
    ],
    gearIntro: "Three things and you are a working Sorceress: a Spirit sword, a Lore helm, and enough Faster Cast Rate to stop feeling slow. All three are shoppable or two runes deep.",
    gear: [
      {
        slot: "Weapon",
        find: "Spirit (Tal Thul Ort Amn) in a four-socket Crystal Sword. Any white Crystal Sword from Normal cows, socketed at Larzuk, is the base.",
        why: "+2 skills and 25–35% FCR for four runes you will have before Act 5 ends."
      },
      {
        slot: "Shield",
        find: "Any +skills shield first, then Spirit in a Monarch (156 Strength). Rhyme and Ancient's Pledge carry you until then.",
        why: "Spirit in the shield stacks with Spirit in the sword: +4 skills and 50–70% FCR from two items."
      },
      {
        slot: "Helm",
        find: "Lore (Ort Sol), then a Harlequin Crest when one drops.",
        why: "+1 skills for two runes; Shako is +2 with life and mana on top."
      },
      {
        slot: "Body armour",
        find: "Stealth (Tal Eth) until Skin of the Vipermagi, then Smoke (Nef Lum) when Act 4 resistances start hurting.",
        why: "Stealth is 25% FCR for two runes; Vipermagi is +1 skills and up to 50% all resistance."
      },
      {
        slot: "Rings and amulet",
        find: "FCR rings and an FCR or +skills amulet until you hit 63%, then keep going toward 105%.",
        why: "Breakpoints, not affixes. Two 10% FCR rings are worth more than any single rare."
      },
      {
        slot: "Boots, belt, gloves",
        find: "Life and resistances. Frostburn or Magefist if you find them; any belt with resistances is a belt.",
        why: "The slots have no class item to chase, so they are pure survivability."
      },
      {
        slot: "Mercenary",
        find: "Act 2 Nightmare Defensive (Holy Freeze) with Insight (Ral Tir Tal Sol), then Treachery (Shael Thul Lem).",
        why: "Meditation ends your mana problem and Holy Freeze is crowd control the Sorceress does not otherwise have."
      },
      {
        slot: "Charms",
        find: "Cold skillers, a Gheed's, resistance small charms. A Cold Rupture sunder once the resistance hit is affordable.",
        why: "A sunder takes an immune monster to 95% resistance, so Cold Mastery still has work to do afterwards."
      }
    ],
    avoid: [
      {
        name: "Energy Shield on a cold build",
        why: "It turns damage into mana, and a Blizzard Sorceress has neither the pool nor the points for it. It belongs to the Nova character."
      },
      {
        name: "Splitting fire and cold",
        why: "Ten points in Fire Ball is a worse Fire Bolt. One element, one mastery, one sunder charm."
      },
      {
        name: "Frozen Orb and Blizzard together",
        why: "They share a cast delay and neither gets enough points. Pick the one you will actually finish."
      },
      {
        name: "Points in Energy",
        why: "Two hundred extra mana and 300 life is a character that dies to one archer volley. Vitality, and let Insight pay for the spells."
      }
    ],
    closing: "Take Blizzard first even if you want the Nova Sorceress later — she is the character that finds the Infinity. The finished spread is on the build page, and the skill tree builder has all thirty skills with their real levels and prerequisites.",
    primaryBuild: "blizzard"
  },
  Warlock: {
    cls: "Warlock",
    eyebrow: "Start here · Warlock",
    title: "So you want to be a Warlock",
    hook: [
      "He has the life of a Barbarian, the mana of a Sorceress, and not one instant spell. Everything the Warlock does has a wind-up, and the wind-up is the fight.",
      "Three trees, three different characters: a binder who fights behind three demons, a blade caster who blinks into packs with two weapons, and a chaos caster who covers the floor in fire and rot. The demon tree is the one that works with no gear at all, because the goatman is a level-1 summon and nothing he owns scales off a weapon you do not have."
    ],
    archetypeIntro: "Three paths, and they share almost nothing. The first is the safe one — it is also the only one this site can promise works without a single trade.",
    archetypes: [
      {
        name: "The Demon binder",
        tagline: "Three demons and a contract.",
        fit: "First character · no gear · no weapon",
        body: "Summon Goatman at level 1, a tainted at 12, a defiler at 18, and Bind Demon at 30 turns the best monster in the room into the fourth. Demonic Mastery and Blood Oath are the multipliers, Death Mark and Blood Boil are where the damage starts. Nothing in the tree asks for a good weapon.",
        buildId: "demon-binder"
      },
      {
        name: "The Eldritch blade",
        tagline: "Two blades and a hex.",
        fit: "Second character · wants to be in melee",
        body: "Cleave and Echoing Strike with Psychic Ward to survive the gap, Blade Warp to leave when the ward is not enough, and Mirrored Blades at 30. It is a melee character with a caster's life pool: the ward and the warp are the build, not the utility.",
        buildId: "eldritch-blade"
      },
      {
        name: "The Chaos caster",
        tagline: "The floor is the spell.",
        fit: "Third character · you like area denial",
        body: "Miasma Bolt into Miasma Chain, Ring of Fire into Flame Wave, with Sigils layered underneath it all. Apocalypse at 30 is the payoff. It comes online last and clears a marked room better than anything else in the class.",
        buildId: "chaos-warlock"
      }
    ],
    focusTitle: "If you want to focus on demons",
    focusIntro: "The demon tree is a ladder, not a menu. You do not pick one summon — you build up to all three, and then you make them hit harder.",
    focus: [
      {
        head: "Each summon sits behind the last",
        body: "Goatman at 1, tainted at 12 (behind goatman), defiler at 18 (behind tainted). Bind Demon at 30 needs Engorge and the defiler. That is the whole spine of the tree and it is not optional — the points are the price of the third body."
      },
      {
        head: "Mastery before a second summon",
        body: "Demonic Mastery and Blood Oath multiply the demons you already have. A second goatman is one more body; a point in Mastery is every body hitting harder. Take the mastery first and the new summon when it unlocks, not before."
      },
      {
        head: "Death Mark is where damage starts",
        body: "Mark the pack, then hit it: Blood Boil and Engorge both pay off on a marked target, and a marked kill is what turns a single fight into a chain. A Warlock who skips the mark is doing half of his damage and wondering why the pets feel weak."
      },
      {
        head: "Your life is the upkeep",
        body: "Blood Oath and Consume are paid for out of your own globe. Watch the red bar, not the cooldowns — a Warlock at half life with three demons up is one archer volley from a corpse run, and the corpse run is longer than the fight."
      },
      {
        head: "Stand behind the sigils, not in them",
        body: "The chaos tree's sigils and waves are ground effects with a delay. Put them in front of the pack and let the demons walk in. Placing them under your own feet is how Warlocks die to their own clear."
      },
      {
        head: "There is no settled meta yet",
        body: "The Warlock is the newest class in Resurrected and the least written about. That is an advantage: nobody will tell you your plan is wrong. It also means the demon tree is the only path with an obvious safe shape — start there."
      }
    ],
    levelIntro: "110 points by the end. The Warlock spreads them wider than most classes because every summon has a mastery behind it; this is the order a demon binder spends them.",
    levels: [
      {
        band: "1–5",
        take: "Summon Goatman 1, Demonic Mastery 1, then Goatman to 5.",
        skip: "Miasma Bolt, Hex: Bane, Levitation Mastery, Cleave.",
        why: "The goatman is your only damage at level 1 and Mastery is the reason it is worth having."
      },
      {
        band: "6–11",
        take: "Death Mark 1, Blood Oath 1 at 6, then Demonic Mastery toward 10.",
        skip: "Ring of Fire, Sigil: Lethargy, Summon Tainted until 12.",
        why: "Mark and Oath are the two multipliers the tree is built around; a second body before them is a body that hits for nothing."
      },
      {
        band: "12–17",
        take: "Summon Tainted 1 at 12, then alternate Mastery and Goatman.",
        skip: "Echoing Strike, Miasma Chain, Hex: Purge.",
        why: "The tainted is the point where the pack stops dying to every archer in the room."
      },
      {
        band: "18–23",
        take: "Summon Defiler 1 and Blood Boil 1 at 18, then finish Demonic Mastery.",
        skip: "Psychic Ward, Blade Warp, Flame Wave, Sigil: Death.",
        why: "Defiler completes the three-summon core and Blood Boil is the first real damage spike you control."
      },
      {
        band: "24–29",
        take: "Engorge 1 at 24, then Blood Oath and Death Mark toward 20.",
        skip: "Enhanced Entropy, Cleave, the entire chaos tree.",
        why: "Engorge is the sustain that lets the pack hold a doorway while you re-mark from behind it."
      },
      {
        band: "30+",
        take: "Bind Demon 1 and Consume 1 at 30, then max Summon Goatman and Demonic Mastery; spare points into Blood Oath and Engorge.",
        skip: "Apocalypse, Mirrored Blades — those are the other two characters.",
        why: "Bind Demon is the payoff for the whole tree: the best monster in the room becomes the fourth summon, and it is free."
      }
    ],
    opening: [
      "Summon Goatman (1)",
      "Demonic Mastery (1)",
      "Summon Goatman to 5",
      "Death Mark (1) at 6",
      "Blood Oath (1)",
      "Summon Tainted (1) at 12",
      "Demonic Mastery to 10",
      "Summon Defiler (1) at 18",
      "Blood Boil (1)",
      "Bind Demon (1) at 30"
    ],
    gearIntro: "This is the one path on the site where the weapon genuinely does not matter. Take life, resistances and +skills, in that order.",
    gear: [
      {
        slot: "Weapon",
        find: "Any dagger, wand or one-handed sword with +skills; a Lore-tier caster weapon is enough for Hell. A two-hander (staff, polearm, maul) works too — Levitation Mastery holds it in one hand — but then the off-hand has to be a grimoire, because a two-hander leaves no room for a shield.",
        why: "The demons do the damage and nothing in the tree scales off your weapon's base damage."
      },
      {
        slot: "Off-hand",
        find: "A grimoire with +Warlock skills first — it is the class's own off-hand and rolls +1–3 class skills — then a shield with resistances, and Spirit (Tal Thul Ort Amn) in a Monarch once the Strength is there.",
        why: "+2 skills applies to every summon, every mastery and every mark at once."
      },
      {
        slot: "Helm",
        find: "Lore (Ort Sol), then anything with +skills or life — a peasant crown with a good roll is a real helm here.",
        why: "+1 all skills is a point in three summons and two masteries simultaneously."
      },
      {
        slot: "Body armour",
        find: "Stealth (Tal Eth) while levelling, Smoke (Nef Lum) when Act 4 resistances start hurting, Treachery (Shael Thul Lem) if you move to the blade tree.",
        why: "He has Barbarian life but not Barbarian resistances, and the resistance gap is what kills him in Hell."
      },
      {
        slot: "Amulet and rings",
        find: "+skills first, then life, mana and resistances. Faster Cast Rate on the ring slots is worth more than it looks.",
        why: "Everything the Warlock casts has a wind-up; FCR is the only way to shorten it."
      },
      {
        slot: "Gloves, belt, boots",
        find: "Life, resistances, and Strength for a Monarch. Bloodfist or Magefist early, any 20+ Strength boots later.",
        why: "There is no class-specific armour to chase, so the slots are pure survivability."
      },
      {
        slot: "Mercenary",
        find: "Act 2 Nightmare Defensive (Holy Freeze) with Insight (Ral Tir Tal Sol), then Treachery.",
        why: "Holy Freeze slows the pack your demons are chewing on, and Meditation pays for the re-summons."
      },
      {
        slot: "Charms",
        find: "Any +skills grand charm, then resistance and life small charms. A Black Cleft or Rotting Fissure sunder if you move to chaos.",
        why: "A sunder only works on the skills you cast yourself, so it does nothing for your pets; it starts to matter once points go into chaos."
      }
    ],
    avoid: [
      {
        name: "Splitting three trees",
        why: "The demon tree wants thirty points before it is a build. Ten in demons and ten in chaos is a character with neither an army nor a spell."
      },
      {
        name: "Treating him as a Necromancer",
        why: "No skeletons, no Corpse Explosion, no curse doing the work for you. The demons are the damage and you are expected to mark targets yourself."
      },
      {
        name: "Levelling in the chaos tree",
        why: "Miasma Bolt at level 1 is a slow single-target spell with nothing in front of it. Take the goatman and come back to chaos on the next character."
      },
      {
        name: "Ignoring the life cost",
        why: "Blood Oath and Consume are paid out of your globe. The most common dead Warlock is one who spent his own life to keep pets alive that were about to be resummoned anyway."
      }
    ],
    closing: "Take the Demon Binder first — he clears Hell without a weapon and he is the character that finds the gear the other two want. All three finished spreads are on their build pages, and the skill tree builder has all thirty skills with their real levels and prerequisites.",
    primaryBuild: "demon-binder"
  }

};

/* The same class paths, asked the other way round: what do you want to be
   doing? Each style lists the path cards it fits, by build id. The build fails
   if a style names a card that does not exist, or if a card sits in no style. */
const PLAYSTYLES = [
  {
    id: "ranged",
    name: "Fight at range",
    question: "Bows, javelins and thrown traps. The pack should die before it reaches you.",
    detail: "Four paths. The Lightning Javazon and the Lightning Trapper reach Hell on shopped gear. Both bow builds want one specific weapon before they feel right.",
    builds: ["javazon", "bowazon", "magezon", "trapper"],
  },
  {
    id: "melee",
    name: "Get in close",
    question: "Swords, axes and claws. You want to be the one swinging.",
    detail: "Eight paths. The Fury Druid and the Whirlwind Barbarian work as a first character; the Mosaic Assassin and the Smiter want a particular item first.",
    builds: ["whirlwind", "fury-druid", "kicker", "zealot", "mosaic", "eldritch-blade", "smiter", "berserker"],
  },
  {
    id: "army",
    name: "Build an army",
    question: "Minions that fight for you, so you never stand alone.",
    detail: "Three paths. The Necromancer Summoner needs no gear at all; the Druid and the Warlock play the same idea their own way.",
    builds: ["summoner", "zoo-druid", "demon-binder"],
  },
  {
    id: "spells",
    name: "Cast spells",
    question: "Frost, fire, lightning, hammers or bone. The damage comes from a skill, not a swing.",
    detail: "Eight paths. The Hammerdin and the Blizzard Sorceress clear Hell on the least gear; the rest want one item before they come together.",
    builds: ["blizzard", "fire-sorc", "nova", "hammerdin", "bone-necro", "poison-nova", "wind-druid", "chaos-warlock"],
  },
  {
    id: "farm",
    name: "Farm one spot",
    question: "One run, over and over, for gold and runes.",
    detail: "One path. The Travincal Gold Barbarian is built to farm the High Council in Act III alone, run after run.",
    builds: ["trav-barb"],
  },
];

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
