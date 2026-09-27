// ── MOCK AI VERDICT ENGINE ──────────────────────────────────────────────
// TrustTag Coeliac's entire pitch is that a product's verdict comes from an
// AI *reading and reasoning about* the label — not from matching ingredient
// strings against a fixed keyword list. This file is the stand-in for that
// model call while the project is a UI mockup.
//
// In production this function is replaced by a real request to a language
// model (e.g. the Claude API) with a prompt along the lines of:
//
//   "You are a careful coeliac dietitian. Given this product's full
//    ingredients list and 'may contain' statement, and this user's coeliac
//    profile (diagnosis status, trace sensitivity, oats policy, and any
//    free-text notes), decide: safe / caution / unsafe — and explain your
//    reasoning in plain English, citing the exact phrase that drove the
//    decision. Do not rely on a fixed keyword list; reason about aliases,
//    cross-contamination risk, and context."
//
// The heuristic below only exists to make the mockup feel alive — it is
// intentionally simple and is NOT the product mechanism.

export type Verdict = "safe" | "caution" | "unsafe";

export type AIVerdictResult = {
  verdict: Verdict;
  confidence: number; // 0–100, purely cosmetic in the mock
  headline: string;
  reasoning: string[];
  flagged?: string;
  model: string;
};

export type CoeliacProfileInput = {
  traceSensitivity: "strict" | "relaxed";
  oatsPolicy: "certified-gf-only" | "any-oats-ok";
};

const DEFAULT_PROFILE_INPUT: CoeliacProfileInput = {
  traceSensitivity: "strict",
  oatsPolicy: "certified-gf-only",
};

const GLUTEN_SOURCES = [
  { term: "barley malt", note: "barley is a gluten grain — malt extracts from it carry gluten even in small amounts" },
  { term: "malt vinegar", note: "traditionally distilled from barley; UK malt vinegar is generally treated as gluten-containing unless stated otherwise" },
  { term: "wheat starch", note: "wheat-derived; only safe at the very low, codex-standard residual level when explicitly labelled as such" },
  { term: "hydrolysed wheat protein", note: "a wheat-derived ingredient that reads as an additive but is not gluten-free" },
  { term: "brewer's yeast", note: "typically a by-product of barley brewing" },
  { term: "semolina", note: "made from durum wheat" },
  { term: "couscous", note: "a wheat product" },
  { term: "spelt", note: "an ancient wheat variety — contains gluten" },
  { term: "kamut", note: "an ancient wheat variety — contains gluten" },
  { term: "triticale", note: "a wheat-rye hybrid — contains gluten" },
  { term: "rye", note: "a gluten grain" },
  { term: "barley", note: "a gluten grain" },
  { term: "wheat", note: "a gluten grain" },
  { term: "seitan", note: "made almost entirely from wheat gluten" },
];

const SOY_SAUCE_CAVEAT = "soy sauce";

export function getAIVerdict(
  input: { name: string; ingredients: string; mayContain?: string },
  profile: CoeliacProfileInput = DEFAULT_PROFILE_INPUT,
): AIVerdictResult {
  const ingredients = input.ingredients.toLowerCase();
  const mayContain = (input.mayContain ?? "").toLowerCase();
  const certifiedGF = /certified gluten[- ]free|gluten[- ]free certified|coeliac uk accredited/.test(
    ingredients,
  );

  // 1. Confirmed gluten source in the ingredients themselves → unsafe.
  const directHit = GLUTEN_SOURCES.find((g) => ingredients.includes(g.term));
  if (directHit) {
    return {
      verdict: "unsafe",
      confidence: 96,
      headline: `Contains ${directHit.term} — not safe for a coeliac diet.`,
      reasoning: [
        `The ingredients list includes "${directHit.term}". ${directHit.note}.`,
        "This is a direct ingredient, not a trace warning, so it's treated as a confirmed conflict rather than a caution.",
      ],
      flagged: directHit.term,
      model: "trusttag-coeliac-ai-v1 (mocked)",
    };
  }

  // 2. Soy sauce without a "gluten-free" qualifier alongside it — a classic
  //    hidden-gluten trap worth calling out specifically.
  if (ingredients.includes(SOY_SAUCE_CAVEAT) && !ingredients.includes("gluten-free soy")) {
    return {
      verdict: "unsafe",
      confidence: 82,
      headline: "Soy sauce is listed without a gluten-free qualifier.",
      reasoning: [
        "Standard soy sauce is usually brewed with wheat, so it's treated as gluten-containing unless the label specifically says otherwise.",
        "Look for a soy sauce explicitly marked gluten-free (typically tamari) as the safe alternative.",
      ],
      flagged: "soy sauce",
      model: "trusttag-coeliac-ai-v1 (mocked)",
    };
  }

  // 3. Oats present — depends on the user's oats policy and certification.
  if (ingredients.includes("oat")) {
    if (certifiedGF) {
      return {
        verdict: "safe",
        confidence: 88,
        headline: "Certified gluten-free oats — safe for your profile.",
        reasoning: [
          "Oats are naturally gluten-free but are very commonly cross-contaminated with wheat, barley or rye during farming and milling.",
          "This one carries a gluten-free certification, which means it's been tested and processed to avoid that cross-contamination.",
        ],
        model: "trusttag-coeliac-ai-v1 (mocked)",
      };
    }
    if (profile.oatsPolicy === "certified-gf-only") {
      return {
        verdict: "caution",
        confidence: 71,
        headline: "Oats without a gluten-free certification.",
        reasoning: [
          "Your profile says you only trust oats when they're certified gluten-free, and this product doesn't carry that certification.",
          "Regular oats are frequently grown or milled alongside wheat, barley or rye, so cross-contamination is a real risk even though oats themselves don't contain gluten.",
        ],
        flagged: "oats",
        model: "trusttag-coeliac-ai-v1 (mocked)",
      };
    }
  }

  // 4. "May contain" trace statement.
  if (/wheat|barley|rye|gluten|oat/.test(mayContain)) {
    if (profile.traceSensitivity === "strict") {
      return {
        verdict: "caution",
        confidence: 74,
        headline: "“May contain” trace warning matches gluten.",
        reasoning: [
          `The pack's precautionary statement — "${input.mayContain}" — flags a possible trace of gluten from shared equipment or facilities.`,
          "Your profile is set to strict on trace warnings, so this is surfaced as a caution rather than a clear pass.",
        ],
        model: "trusttag-coeliac-ai-v1 (mocked)",
      };
    }
    return {
      verdict: "safe",
      confidence: 63,
      headline: "Ingredients are clear; a trace warning is present but relaxed in your profile.",
      reasoning: [
        "No gluten-containing ingredient appears in the ingredients list itself.",
        `There is a "may contain" trace warning, but your profile is set to relax on trace-only warnings, so this reads as safe rather than caution.`,
      ],
      model: "trusttag-coeliac-ai-v1 (mocked)",
    };
  }

  // 5. Nothing concerning found.
  return {
    verdict: "safe",
    confidence: 91,
    headline: "No gluten-containing ingredient or trace warning found.",
    reasoning: [
      "Every ingredient in the list was checked, including less obvious aliases for wheat, barley and rye — none were found.",
      "No precautionary “may contain” statement was present either.",
    ],
    model: "trusttag-coeliac-ai-v1 (mocked)",
  };
}
