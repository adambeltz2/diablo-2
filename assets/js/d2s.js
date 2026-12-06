/* Reader for Diablo II and Diablo II: Resurrected character saves (.d2s).
 *
 * Only what a build guide needs is decoded: character name, class, level, the
 * save-format version, and the hard points spent in each class skill. The file
 * never leaves the page - parse() works on an ArrayBuffer handed over by a
 * FileReader.
 *
 * Layout notes (save versions 96 to 105):
 *   0x00  u32  magic 0xAA55AA55
 *   0x04  u32  version       96 = D2 1.10-1.14, 97-99 = D2R 2.x, 100+ = D2R 3.x
 *   0x14  16B  name          only up to version 103; later saves keep it elsewhere
 *   0x28  u8   class         0-7 (Amazon ... Warlock)   [0x18 from version 104]
 *   0x2A  u8   skill count   one byte per class skill    [0x1A from version 104]
 *   0x2B  u8   level                                     [0x1B from version 104]
 *   0x14F      quests, waypoints, NPC flags, then "gf" stats and the "if" skills
 *   ...  2+N  "if" + one byte of hard points per class skill, in skills.txt order
 *   ...  2    "JM" - the character's item list follows the skills
 *
 * The header of a 104+ save is 833 bytes instead of 335, so the skills block is
 * located by its "if" tag and confirmed by the "JM" tag that must follow it,
 * rather than by a fixed offset.
 */
(function (global) {
  "use strict";

  const CLASSES = [
    "Amazon",
    "Sorceress",
    "Necromancer",
    "Paladin",
    "Barbarian",
    "Druid",
    "Assassin",
    "Warlock",
  ];

  const MAGIC = [0xaa55aa55, 0x55aa55aa];
  const DEFAULT_SKILL_COUNT = 30;
  const LEGACY_HEADER = 0x14f; /* 335 bytes: versions 96-103 */
  const MODERN_HEADER = 833; /* versions 104+ */

  function problem(message) {
    const error = new Error(message);
    error.userMessage = message;
    return error;
  }

  function versionLabel(version) {
    if (version >= 100) return "D2R 3.x";
    if (version >= 97) return "D2R 2.x";
    if (version === 96) return "D2 1.10-1.14";
    return "D2 (older)";
  }

  function readName(bytes, offset) {
    let out = "";
    for (let i = 0; i < 16; i++) {
      const code = bytes[offset + i];
      if (!code) break;
      out += String.fromCharCode(code);
    }
    return out.trim();
  }

  /* Find the "if" skills block: 2 tag bytes, one byte per class skill, then "JM". */
  function findSkills(bytes, start, count) {
    let fallback = null;
    for (let i = start; i + count + 4 <= bytes.length; i++) {
      if (bytes[i] !== 0x69 || bytes[i + 1] !== 0x66) continue;
      let sane = true;
      for (let k = 0; k < count; k++) {
        if (bytes[i + 2 + k] > 20) {
          sane = false;
          break;
        }
      }
      if (!sane) continue;
      const after = i + 2 + count;
      const confirmed = bytes[after] === 0x4a && bytes[after + 1] === 0x4d;
      const block = { offset: i, body: bytes.subarray(i + 2, after), confirmed: confirmed };
      if (confirmed) return block;
      if (!fallback) fallback = block;
    }
    return fallback;
  }

  function parse(buffer, options) {
    const opts = options || {};
    const bytes = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);

    if (bytes.length < 0x90) throw problem("That file is too small to be a character save.");

    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const magic = view.getUint32(0, true);
    if (MAGIC.indexOf(magic) === -1) {
      throw problem("This is not a .d2s character save - the header signature is missing.");
    }

    const version = view.getUint32(4, true);
    if (version < 71 || version > 110) {
      throw problem(
        "Unrecognised save version " + version + ". This reader knows 1.10 through D2R 3.x."
      );
    }

    const legacy = version <= 103;
    const headerEnd = legacy ? LEGACY_HEADER : MODERN_HEADER;
    const classIndex = legacy ? bytes[0x28] : bytes[0x18];
    let skillCount = legacy ? bytes[0x2a] : bytes[0x1a];
    const level = legacy ? bytes[0x2b] : bytes[0x1b];
    const name = legacy ? readName(bytes, 0x14) : "";

    if (classIndex > 7) {
      throw problem("The class byte (" + classIndex + ") is not a class this reader knows.");
    }
    if (!skillCount || skillCount < 10 || skillCount > 64) skillCount = DEFAULT_SKILL_COUNT;

    const block = findSkills(bytes, headerEnd, skillCount);
    if (!block) {
      throw problem("No skill block found - the file may be corrupt or written by a mod.");
    }

    const skills = {};
    let spent = 0;
    for (let slot = 0; slot < skillCount; slot++) {
      const points = block.body[slot];
      if (!points) continue;
      skills[slot] = points;
      spent += points;
    }

    return {
      name: name || opts.name || "",
      className: CLASSES[classIndex],
      classIndex: classIndex,
      level: level > 0 && level <= 99 ? level : 0,
      version: version,
      versionLabel: versionLabel(version),
      skills: skills,
      spent: spent,
      slotCount: skillCount,
      confirmed: block.confirmed,
      size: bytes.length,
    };
  }

  global.D2S = { parse: parse, classes: CLASSES };
})(window);
