import test from "node:test";
import assert from "node:assert/strict";
import {
  normalizeWhitespace,
  wordCount,
  sentenceCount,
  uniqueWordCount,
  toSlug,
} from "../src/index.js";

test("normalizeWhitespace trims and collapses spaces", () => {
  assert.equal(normalizeWhitespace("  hello   world  "), "hello world");
});

test("wordCount handles empty input", () => {
  assert.equal(wordCount("   "), 0);
});

test("wordCount counts normalized words", () => {
  assert.equal(wordCount("one   two\nthree"), 3);
});

test("sentenceCount handles punctuation", () => {
  assert.equal(sentenceCount("Hello world. How are you? Great!"), 3);
});

test("sentenceCount handles text without punctuation", () => {
  assert.equal(sentenceCount("single sentence without punctuation"), 1);
});

test("uniqueWordCount ignores case and punctuation", () => {
  assert.equal(uniqueWordCount("Hello, hello! WORLD world."), 2);
});

test("toSlug converts text to kebab case", () => {
  assert.equal(toSlug("Hello Open Source World"), "hello-open-source-world");
});

test("toSlug removes accents and symbols", () => {
  assert.equal(toSlug("Café Déjà Vu!!!"), "cafe-deja-vu");
});
