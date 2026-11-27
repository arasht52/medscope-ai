// Explicit MVP image approval scope; do not infer approval from file existence.
export const approvedPathologyQuizImages = Object.freeze([
  "/images/pathology/pathology-img-026.jpg",
  "/images/pathology/pathology-img-006.jpg",
  "/images/pathology/pathology-img-028.jpg",
  "/images/pathology/pathology-img-015.jpg",
  "/images/pathology/pathology-img-022.jpg",
  "/images/pathology/pathology-img-024.jpg",
  "/images/pathology/pathology-img-029.jpg",
  "/images/pathology/pathology-img-002.jpg",
  "/images/pathology/pathology-img-019.jpg",
  "/images/pathology/pathology-img-018.jpg",
  "/images/pathology/pathology-img-001.jpg",
  "/images/pathology/pathology-img-023.jpg",
  "/images/pathology/pathology-img-013.jpg",
  "/images/pathology/pathology-img-012.jpg",
  "/images/pathology/pathology-img-027.jpg",
  "/images/pathology/pathology-img-007.jpg",
  "/images/pathology/pathology-img-017.jpg",
  "/images/pathology/pathology-img-030.jpg",
  "/images/pathology/pathology-img-020.jpg",
  "/images/pathology/pathology-img-005.jpg",
  "/images/pathology/pathology-img-011.jpg",
  "/images/pathology/pathology-img-003.jpg",
  "/images/pathology/pathology-img-016.jpg",
  "/images/pathology/pathology-img-010.jpg",
  "/images/pathology/pathology-img-008.jpg",
  "/images/pathology/pathology-img-004.jpg",
  "/images/pathology/pathology-img-021.jpg",
  "/images/pathology/pathology-img-009.jpg",
  "/images/pathology/pathology-img-014.jpg",
  "/images/pathology/pathology-img-025.jpg",
]);

// Images kept as approved assets (Atlas/study/memory) but made INELIGIBLE for the
// image-identification quiz only. 003/024/027/030: in-pixel feature labels effectively
// disclose the diagnosis for a "which disease is this?" item. 021/023: diagnostic
// adequacy pending pathologist sign-off. Owner-directed (Phase 4 closeout); no image
// file is altered. The Pathology image quiz filters these out of its answer pool.
export const imageQuizIneligibleImages = Object.freeze([
  "/images/pathology/pathology-img-003.jpg",
  "/images/pathology/pathology-img-024.jpg",
  "/images/pathology/pathology-img-027.jpg",
  "/images/pathology/pathology-img-030.jpg",
  "/images/pathology/pathology-img-021.jpg",
  "/images/pathology/pathology-img-023.jpg",
]);
