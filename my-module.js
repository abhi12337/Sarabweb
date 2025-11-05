/**
 * Merges discontinuous time ranges within a given threshold.
 * 
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged (merge if gap < threshold)
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */
const mergeTimeRanges = (ranges, threshold) => {
  if (!Array.isArray(ranges)) return [];
  if (typeof threshold !== 'number' || Number.isNaN(threshold) || threshold < 0) {
    throw new TypeError('threshold must be a non-negative number');
  }

  const valid = ranges
    .filter(r => Array.isArray(r) && r.length >= 2)
    .map(r => [Number(r[0]), Number(r[1])])
    .filter(([s, e]) => Number.isFinite(s) && Number.isFinite(e) && s < e);

  if (valid.length === 0) return [];

  valid.sort((a, b) => (a[0] === b[0] ? a[1] - b[1] : a[0] - b[0]));

  const merged = [];
  let [currStart, currEnd] = valid[0];

  for (let i = 1; i < valid.length; i++) {
    const [s, e] = valid[i];
    const gap = s - currEnd;

    if (s <= currEnd || gap < threshold) {
      currEnd = Math.max(currEnd, e);
    } else {
      merged.push([currStart, currEnd]);
      currStart = s;
      currEnd = e;
    }
  }

  merged.push([currStart, currEnd]);
  return merged;
};

module.exports = { mergeTimeRanges };
