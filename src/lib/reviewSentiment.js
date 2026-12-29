// Client-side positive-only sentiment filter & deduplicator for homepage Google reviews

const STRONG_NEGATIVE_PATTERNS = [
  /\bcockroach(es)?\b/i,
  /\blizard(s)?\b/i,
  /\bmosquito(es)?\b/i,
  /\bbed\s*bug(s)?\b/i,
  /\binsect(s)?\b/i,
  /\brats?\b/i,
  /\bdirty\b/i,
  /\bunhygienic\b/i,
  /\bworst\b/i,
  /\bhorrible\b/i,
  /\bterrible\b/i,
  /\bpathetic\b/i,
  /\bawful\b/i,
  /\bdisgusting\b/i,
  /\brude\b/i,
  /\barrogant\b/i,
  /\bscam\b/i,
  /\bcheat(ed|ing)?\b/i,
  /\bfraud\b/i,
  /\boverpriced\b/i,
  /\bnot\s+good\b/i,
  /\bnot\s+clean\b/i,
  /\bnot\s+recommended\b/i,
  /\bnever\s+(again|stay|visit)\b/i,
  /\bavoid\b/i,
  /\bwaste\s+of\s+money\b/i,
  /\bbad\s+(experience|service|room|staff|hotel|smell|behaviour|behavior)\b/i,
  /\bpoor\s+(service|room|staff|cleanliness|hygiene|maintenance|quality)\b/i,
  /\bsmell(y|s|ing)?\b/i,
  /\bstain(s|ed)?\b/i,
  /\bbroken\b/i,
  /\bleak(ing|s)?\b/i,
  /\bno\s+(hot\s+water|ac|water|wifi|parking|towels?)\b/i,
  /\bfood\s+is\s+average\b/i,
  /\bneed\s+professional\b/i,
  /\bneed\s+(to\s+)?improv(e|ement)\b/i,
  /\bok\s*ok\b/i,
  /\baverage\b/i,
  /\bdisappoint(ed|ing)?\b/i,
  /\bcomplain(t|s|ed)?\b/i,
  /\bmore\s+than\s+room\s+rent\b/i,
  /\brequired\s+to\s+tell\s+them\b/i,
  /\bnot\s+providing\s+us\b/i,
  /\bdon'?t\s+have\s+kitchen\b/i,
  /\bdont\s+have\s+kitchen\b/i,
  /\bonly\s+one\s+thing\s+is\s+missing\b/i,
  /\brough\s+on\s+the\s+edges\b/i,
  /\bhigher\s+side\b/i,
  /\bnot\s+close\s+to\s+temple\b/i,
  /\bbit\s+far\s+from\s+temple\b/i,
  /\blittle\s+(high|far)\b/i,
  /\bvery\s+bad\b/i,
  /\btoo\s+bad\b/i,
  /\bservice\s+(is\s+)?ok(ay)?\b/i,
  /\bcheaper\s+than\s+directly\b/i,
  /\bjust\s+need\s+to\b/i,
  /\bno\s+shops\s+nearby\b/i,
  /\bdon'?t\s+have\s+restaurant\b/i,
  /\bdont\s+have\s+restaurant\b/i,
  /\bunable\s+to\s+tell\s+about\s+rooms\b/i,
  /\bnot\s+(great|helpful|friendly|worth|clean|comfortable)\b/i,
  /\bworst\s+(stay|hotel|experience|staff|room)\b/i,
  /\bdon'?t\s+(book|stay|visit|recommend)\b/i,
  /\bdo\s+not\s+(book|stay|visit|recommend)\b/i,
];

const POSITIVE_KEYWORDS = [
  [/\bexcellent\b/i, 3],
  [/\bamazing\b/i, 3],
  [/\bwonderful\b/i, 3],
  [/\bfantastic\b/i, 3],
  [/\bmarvelous\b/i, 3],
  [/\bawesome\b/i, 3],
  [/\bsuperb\b/i, 3],
  [/\bhighly\s+recommend(ed)?\b/i, 3],
  [/\b100%\s+recommend\b/i, 3],
  [/\bwould\s+(totally\s+|definitely\s+)?recommend\b/i, 2.5],
  [/\bbest\b/i, 2.5],
  [/\bloved\b/i, 2.5],
  [/\bclean\b/i, 2],
  [/\bhygien(e|ic)\b/i, 2],
  [/\bneat\s*(and|&|n)\s*tidy\b/i, 2],
  [/\bspacious\b/i, 2],
  [/\bcomfortable\b/i, 2],
  [/\bpolite\b/i, 2],
  [/\bhelpful\b/i, 2],
  [/\bfriendly\b/i, 2],
  [/\bco[\s-]?operative\b/i, 2],
  [/\bhospitality\b/i, 2],
  [/\bpeaceful\b/i, 1.5],
  [/\baffordable\b/i, 1.5],
  [/\breasonable\b/i, 1.5],
  [/\bvalue\s+for\s+money\b/i, 2],
  [/\bwell\s+maintained\b/i, 2],
  [/\bgreat\b/i, 2],
  [/\bnice\b/i, 1.5],
  [/\bgood\b/i, 1],
  [/\bpleasant\b/i, 2],
  [/\bquiet\b/i, 1],
  [/\bsecure\b/i, 1.5],
  [/\bsafe\b/i, 1.5],
  [/\b0\s+inconvenience\b/i, 2.5],
  [/\bno\s+inconvenience\b/i, 2.5],
  [/\bsupportive\b/i, 1.5],
  [/\bhumble\b/i, 1.5],
  [/\bperfect\b/i, 2],
  [/\bbeautiful\b/i, 1.5],
  [/\bfamily\b/i, 0.8],
];

const MILD_NEGATIVE_WORDS = [
  /\bissue\b/i,
  /\bproblem\b/i,
  /\bdirty\b/i,
  /\bbad\b/i,
  /\bpoor\b/i,
  /\bslow\b/i,
  /\bno\s+response\b/i,
  /\bexpensive\b/i,
  /\bcostly\b/i,
  /\bsmall\s+room\b/i,
  /\bnoisy\b/i,
  /\buncomfortable\b/i,
  /\bunhelpful\b/i,
];

function parseStarCount(item) {
  if (typeof item?.rating === "number") return item.rating;
  if (typeof item?.stars === "string") {
    const matches = item.stars.match(/★/g);
    return matches ? matches.length : 5;
  }
  return 5;
}

export function isPositiveReview(item) {
  const text = String(item?.text || "").trim();
  const rating = parseStarCount(item);

  if (rating < 4) return false;
  if (text.length < 15) return false;

  for (const pattern of STRONG_NEGATIVE_PATTERNS) {
    if (pattern.test(text)) return false;
  }

  let score = rating === 5 ? 1 : 0;
  for (const [pattern, weight] of POSITIVE_KEYWORDS) {
    if (pattern.test(text)) score += weight;
  }
  for (const pattern of MILD_NEGATIVE_WORDS) {
    if (pattern.test(text)) score -= 2.5;
  }

  return score >= 2;
}

export function mergeAndFilterPositiveReviews(liveReviews = [], fallbackReviews = []) {
  const combined = [...liveReviews, ...fallbackReviews];
  const seen = new Set();
  const filtered = [];

  for (const item of combined) {
    if (!isPositiveReview(item)) continue;
    const author = String(item?.author || "Guest").trim();
    const text = String(item?.text || "").trim();
    const key = `${author.toLowerCase()}::${text.toLowerCase().slice(0, 60)}`;
    if (seen.has(key)) continue;
    seen.add(key);

    filtered.push({
      ...item,
      author,
      text,
      stars: item?.stars || "★★★★★",
    });
  }

  return filtered;
}
