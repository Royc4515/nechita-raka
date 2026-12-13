import assert from "node:assert/strict";
import { test } from "node:test";
import "../../web/search-layout.js";

const { foundCount, isLatin, layoutHint, matchKind, queryQuality, toHebrewLayout, useLayout } = globalThis.NR_LAYOUT;
// The page's own forms come from its synonym list; here a word is only itself.
const self = (token) => [[token, 1]];
const doc = (t, k = "", b = "") => ({ t, k, b });

test("Hebrew typed with the keyboard left in English reads back as the Hebrew (SI-1452 layout)", () => {
  // Ops Hub, week 6.12-12.12.2026, CS site: "איך נרשמים למעונו(ת)"
  assert.equal(toHebrewLayout("thl branho"), "איך נרשמים");
  assert.equal(toHebrewLayout("thl branho kngubu"), "איך נרשמים למעונו");
  assert.equal(toHebrewLayout("ngubu,"), "מעונות");
  assert.equal(toHebrewLayout(",ap"), "תשפ");
  assert.equal(toHebrewLayout("THL"), "איך");
  assert.equal(toHebrewLayout("tcdsvuzjyhflknobixgp;m.era,"), "אבגדהוזחטיכךלמםנןסעפףצץקרשת");
});

test("only a query made of the keys Hebrew letters sit on is a candidate", () => {
  assert.ok(isLatin("thl branho"));
  assert.ok(isLatin("ngubu,"));
  assert.ok(isLatin("Moodle"));
  assert.ok(!isLatin("איך נרשמים"));
  assert.ok(!isLatin("מועד b"));
  assert.ok(!isLatin("89230"));
  assert.ok(!isLatin("  "));
});

test("how a word sits in a field: whole word, start of a word, or inside another word", () => {
  assert.equal(matchKind("למדה moodle", "moodle"), 3);
  assert.equal(matchKind("איך נרשמים למעונות", "למעונו"), 2);
  assert.equal(matchKind("whatsapp", "ap"), 1);
  assert.equal(matchKind("bar gate", "rga"), 0);
  assert.equal(matchKind("bargate", "rga"), 1);
  // ה is the article and keeps the word whole; another prefix letter makes it a different word (#128)
  assert.equal(matchKind("השאטל לקמפוס", "שאטל"), 3);
  assert.equal(matchKind("משרת סטודנט", "שרת"), 1);
  assert.equal(matchKind("", "שרת"), 0);
});

test("a list is as good as its best result; 'all' needs every word, 'any' one", () => {
  const docs = [doc("איך נרשמים למעונות", "מעונות דיור"), doc("משרת סטודנט")];
  assert.equal(queryQuality(docs, ["נרשמים"], self), 3);
  assert.equal(queryQuality(docs, ["נרשמים", "למעונו"], self), 2);
  assert.equal(queryQuality(docs, ["שרת"], self), 1);
  assert.equal(queryQuality(docs, ["שרת", "דיור"], self, "all"), 0);
  assert.equal(queryQuality(docs, ["שרת", "דיור"], self, "any"), 3);
  assert.equal(queryQuality([], ["שרת"], self), 0);
  // a huge pasted query (security review of #134): no stack overflow
  assert.equal(queryQuality(docs, Array(300000).fill("נרשמים"), self), 3);
  // a synonym's whole word counts
  assert.equal(queryQuality([doc("למדה")], ["moodle"], () => [["moodle", 1], ["למדה", 1]]), 3);
});

test("a comma, semicolon or inner full stop marks Hebrew typed in English (ת, ף, ץ)", () => {
  assert.ok(layoutHint("ngubu,"));
  assert.ok(layoutHint(",ap"));
  assert.ok(layoutHint("cs;"));
  assert.ok(layoutHint("k.n"));
  assert.ok(!layoutHint("thl branho"));
  assert.ok(!layoutHint("exams."));
  assert.ok(!layoutHint("moodle"));
});

test("the Hebrew layout wins only when the letters as typed were not meant", () => {
  // nothing as typed, anything in Hebrew: "thl branho" is "איך נרשמים" (Ops Hub, 6.12-12.12.2026)
  assert.ok(useLayout(0, 2));
  assert.ok(useLayout(0, 1));
  assert.ok(!useLayout(0, 0));
  // "chi" only inside a lecturer's address, "בין" a word on the site
  assert.ok(useLayout(1, 3));
  // inside another word both ways: no reason to prefer the Hebrew
  assert.ok(!useLayout(1, 2));
  assert.ok(!useLayout(1, 1));
  // the start or the whole of a real word stays as typed: "cs", "moodle", an English word being typed ("regi")
  assert.ok(!useLayout(2, 3));
  assert.ok(!useLayout(3, 3));
  assert.ok(!useLayout(3, 1));
  // with a comma or a semicolon the Hebrew wins a tie: ",ap" starts "app" and "תשפ" starts "תשפ״ז"
  assert.ok(useLayout(2, 2, true));
  assert.ok(useLayout(1, 3, true));
  assert.ok(!useLayout(3, 2, true));
  assert.ok(!useLayout(2, 0, true));
});

test("what the dashboard hears: results that only match inside other words count as nothing found", () => {
  // "שרת" in "משרת סטודנט" (Ops Hub, 29.11-5.12.2026), in the page search and in the palette alike
  assert.equal(foundCount(5, { strong: false }), 0);
  assert.equal(foundCount(5, { strong: true }), 5);
  // a close spelling or a course is a real find
  assert.equal(foundCount(4, { strong: false, fuzzy: true }), 4);
  assert.equal(foundCount(3, { strong: false, courses: 1 }), 3);
  assert.equal(foundCount(0, { strong: false }), 0);
});
