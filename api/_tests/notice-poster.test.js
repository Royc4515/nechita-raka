import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { loadContent } from "../../faculties/content.js";
import { FACULTIES } from "../../faculties/index.js";

// A notice may link to the event's poster (`poster`, a file in shared/posters/); the page shows it as a button.
test("every notice poster is a plain image file name that exists in shared/posters/", () => {
  for (const faculty of Object.values(FACULTIES)) {
    for (const n of loadContent(faculty).notices.filter((x) => x.poster != null)) {
      assert.match(n.poster, /^[a-z0-9-]+\.(jpg|png|webp)$/, `${faculty.id}/${n.id}`);
      assert.ok(existsSync(`shared/posters/${n.poster}`), `${faculty.id}/${n.id}: shared/posters/${n.poster} is missing`);
    }
  }
});

test("the hackathon notice carries its poster on both faculties", () => {
  for (const faculty of Object.values(FACULTIES)) {
    const n = loadContent(faculty).notices.find((x) => x.id === "agentic-hackathon-5787");
    assert.equal(n && n.poster, "agentic-hackathon-5787.jpg", faculty.id);
  }
});

test("the page renders the poster button only for a safe file name", () => {
  const html = readFileSync("web/index.html", "utf8");
  assert.match(html, /n\.poster && \/\^\[a-z0-9-\]\+\\\.\(jpg\|png\|webp\)\$\/\.test\(n\.poster\)/);
  assert.match(html, /href: `\.\/assets\/posters\/\$\{n\.poster\}`/);
});
