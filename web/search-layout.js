/*
  Search helpers with no DOM: the Hebrew keyboard layout, how well a query's words sit in a result, and what
  counts as a find for the dashboard.
  Used by the site search and the palette in index.html, and by the tests (api/_tests/search-layout.test.js).

  A plain script, like shabbat-times.js: no import or export, so index.html loads it before its own script,
  and Node loads it with a side-effect import. The functions go on globalThis.NR_LAYOUT.
*/
(function (root) {
  "use strict";

  // The Israeli layout (SI-1452): the Hebrew letter on each English key. q and w carry / and '.
  const QWERTY_TO_HEBREW = Object.freeze({
    q: "/", w: "'", e: "ק", r: "ר", t: "א", y: "ט", u: "ו", i: "ן", o: "ם", p: "פ",
    a: "ש", s: "ד", d: "ג", f: "כ", g: "ע", h: "י", j: "ח", k: "ל", l: "ך", ";": "ף",
    z: "ז", x: "ס", c: "ב", v: "ה", b: "נ", n: "מ", m: "צ", ",": "ת", ".": "ץ",
  });

  /** The query as it would read had the keyboard been in Hebrew ("thl branho" is "איך נרשמים"). */
  const toHebrewLayout = (text) => [...String(text).toLowerCase()].map((ch) => QWERTY_TO_HEBREW[ch] || ch).join("");

  /** Typed only on the keys that carry Hebrew letters (and spaces), with at least one letter. */
  const isLatin = (raw) => /^[a-z;,.' ]+$/i.test(raw) && /[a-z]/i.test(raw);

  /**
   * How a word sits in a normalized field: 3 = a whole word, 2 = the start of a word, 1 = inside another word,
   * 0 = absent. ה before a word is the article ("השאטל") and keeps it whole; any other prefix letter may make it
   * another word ("שרת" in "משרת"), so that counts as inside.
   */
  function matchKind(field, word) {
    let best = 0;
    for (let i = field.indexOf(word); i !== -1 && best < 3; i = field.indexOf(word, i + 1)) {
      const before = field[i - 1];
      const starts = i === 0 || before === " " || (before === "ה" && (i === 1 || field[i - 2] === " "));
      const end = i + word.length;
      const ends = end === field.length || field[end] === " ";
      best = Math.max(best, starts ? (ends ? 3 : 2) : 1);
    }
    return best;
  }

  /**
   * How well one result ({ t, k, b }) matches the words typed, in matchKind's terms. `formsOf(token)` gives
   * [[form, weight]] (the word, its synonyms, the word without a prefix letter). mode "all": the weakest word
   * decides; "any": the best one does.
   */
  function docQuality(doc, tokens, formsOf, mode = "all") {
    const kinds = tokens.map((token) => {
      let best = 0;
      for (const [form] of formsOf(token)) {
        for (const field of ["t", "k", "b"]) best = Math.max(best, matchKind(doc[field] || "", form));
      }
      return best;
    });
    // A loop, not Math.min(...kinds): a pasted query of 200k words would overflow the call stack.
    if (!kinds.length) return 0;
    return kinds.reduce((a, b) => (mode === "all" ? Math.min(a, b) : Math.max(a, b)));
  }

  /** A list of results is as good as its best one; 0 for an empty list. */
  function queryQuality(docs, tokens, formsOf, mode = "all") {
    let best = 0;
    for (const doc of docs) {
      best = Math.max(best, docQuality(doc, tokens, formsOf, mode));
      if (best === 3) break;
    }
    return best;
  }

  /**
   * Letters glued to a comma, semicolon or full stop: ת, ף and ץ in Hebrew, rare inside an English query
   * ("ngubu," is "מעונות", ",ap" is "תשפ"). A full stop at the very end may close an English sentence.
   */
  const layoutHint = (raw) => /[,;]|\.(?=\S)/.test(String(raw).trim());

  /**
   * Whether to show the Hebrew layout's results instead of the letters as typed, from the two lists' qualities
   * (queryQuality). Nothing as typed: any Hebrew result. Otherwise the typed letters keep their results unless they
   * only sit inside other words and the Hebrew is a whole word ("chi" inside an address, "בין" on the site), so a
   * word being typed ("regi", "cs") stays English. With a layout hint, the Hebrew wins a tie.
   */
  function useLayout(typedQuality, layoutQuality, hinted = false) {
    if (!layoutQuality) return false;
    if (!typedQuality) return true;
    if (hinted) return layoutQuality >= typedQuality;
    return typedQuality <= 1 && layoutQuality === 3;
  }

  /**
   * How many results a search reports to track.js (the dashboard's "searches that found something"). Results that
   * all match only inside other words or behind a prefix letter ("שרת" in "משרת") count as none; a close spelling
   * (fuzzy) or a course is a real find. strong: some site result matched at the start of a word (docQuality >= 2).
   */
  const foundCount = (total, { strong = false, fuzzy = false, courses = 0 } = {}) => (total > 0 && !strong && !fuzzy && !courses ? 0 : total);

  root.NR_LAYOUT = Object.freeze({ QWERTY_TO_HEBREW, toHebrewLayout, isLatin, layoutHint, matchKind, docQuality, queryQuality, useLayout, foundCount });
})(globalThis);
