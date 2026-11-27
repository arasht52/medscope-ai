import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { approvedPathologyQuizImages, imageQuizIneligibleImages } from "../src/shared/lib/pathologyQuizImages.js";
import { buildImageIdentificationQuiz } from "../src/shared/lib/imageQuiz.js";

const data = JSON.parse(readFileSync("src/data/pathology.json", "utf8"));

// Phase 4 closeout: 6 images disabled for the image quiz only (kept as Atlas/study/memory assets).
const expectedIneligible = [
  "/images/pathology/pathology-img-003.jpg",
  "/images/pathology/pathology-img-021.jpg",
  "/images/pathology/pathology-img-023.jpg",
  "/images/pathology/pathology-img-024.jpg",
  "/images/pathology/pathology-img-027.jpg",
  "/images/pathology/pathology-img-030.jpg",
];

test("image quiz eligibility: 30 approved assets, 6 ineligible, 24 quiz-eligible", () => {
  assert.equal(approvedPathologyQuizImages.length, 30, "asset approval list stays 30 (Atlas/memory unaffected)");
  assert.deepEqual([...imageQuizIneligibleImages].sort(), expectedIneligible);
  for (const url of imageQuizIneligibleImages) {
    assert(approvedPathologyQuizImages.includes(url), `ineligible url must be a known approved asset: ${url}`);
  }
  const quizPool = approvedPathologyQuizImages.filter((url) => !imageQuizIneligibleImages.includes(url));
  assert.equal(quizPool.length, 24, "image quiz answer pool is 24 after disabling 6");

  const questions = buildImageIdentificationQuiz(data.items, {
    count: 100, idPrefix: "elig", questionText: "تصویر", approvedImageUrls: quizPool,
  });
  assert.equal(questions.length, 24, "generated image quiz yields exactly 24 eligible questions");
  for (const q of questions) {
    assert(!imageQuizIneligibleImages.includes(q.image.url), `disabled image leaked into quiz: ${q.image.url}`);
  }
});

test("disabled quiz images remain present as pathology assets (Atlas/study unaffected)", () => {
  for (const url of imageQuizIneligibleImages) {
    const item = data.items.find((it) => it.image?.url === url);
    assert(item, `asset must still exist in pathology.json: ${url}`);
  }
});
