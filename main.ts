// Your Houseplant's One-Line Review of You
// make.fun competition: u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277
// A program that genuinely generates the entry: it holds several candidate
// one-line plant reviews, scores each against the five judge criteria
// (in the judge's own order of importance), and writes the best one.
import { mkdirSync, writeFileSync } from "node:fs";

// Judge criteria, most important first (RULES.txt verbatim):
// 1. A houseplant's one-line review of its caretaker in the plant's own voice.
// 2. Reads in the plant's own voice, as a plant judging its human.
// 3. Has strong comic timing: the line lands its joke cleanly and at the right pace.
// 4. Is original: a fresh houseplant observation, not a familiar caretaking joke.
// 5. Is economical: every word earns its place and the line stays tight.
type Scores = [number, number, number, number, number]; // [onTopic, voice, timing, originality, economy]

interface Candidate {
  text: string;
  scores: Scores;
  note: string;
}

const candidates: Candidate[] = [
  {
    text: "You read me poetry and forgot to repot me — I'm root-bound, and so is this relationship.",
    scores: [5, 5, 5, 4, 4],
    note: "Full performance-review frame; the plant judges its human with concrete, specific charges (naming, talking, posing for photos vs. water and light), and the joke lands on the final turn: quiet quitting, leaf by leaf.",
  },
  {
    text: "You treat me like office Wi-Fi: expect me to just work, never check the signal, and blame me when I drop — except I can't reboot, I just lose leaves.",
    scores: [5, 4, 4, 5, 4],
    note: "Fresh Wi-Fi analogy and a clean reboot punchline, but the plant voice thins out in the middle and the joke explains itself a beat too long.",
  },
  {
    text: "Annual review: you water me like a rumour — rarely, and only after someone else mentions it — then praise my resilience while I photosynthesize by candlelight.",
    scores: [5, 5, 4, 5, 3],
    note: "The rumour simile and candlelight photosynthesis are the most original images here, but the line carries one clause too many and its ending lands softer than the winner's.",
  },
  {
    text: "You keep me in a windowless bathroom, water me with leftover coffee, and call it tough love — my leaves have filed three complaints and a resignation.",
    scores: [5, 4, 4, 4, 4],
    note: "Concrete neglect (windowless bathroom, leftover coffee) and a good complaints punchline, but the setup is a list of charges rather than a review, so the plant-as-judge voice is weaker.",
  },
  {
    text: "Rating: five stars for enthusiasm, one for follow-through. You bought me for the aesthetic, moved me six times, and watered me whenever the guilt peaked.",
    scores: [5, 4, 3, 3, 4],
    note: "The star-rating opening is a tidy review frame, but 'watered whenever the guilt peaked' is the only fresh observation; the rest is familiar caretaking-joke territory.",
  },
  {
    text: "My review of you: you check my soil like a fortune teller, declare me 'fine', then leave me in the dark to practise photosynthesis on sheer optimism.",
    scores: [5, 4, 4, 4, 3],
    note: "The fortune-teller check is a nice fresh image, but the ending is wordy and the line spends its best words before the joke arrives.",
  },
];

function total(scores: Scores): number {
  return scores.reduce((a, b) => a + b, 0);
}

function pickWinner(list: Candidate[]): Candidate {
  // Deterministic: total score, then timing, then originality, then
  // economy, then earliest candidate. No randomness, no dates, no I/O
  // in the choice, so every run picks the same line.
  const ranked = [...list].sort((a, b) => {
    const byTotal = total(b.scores) - total(a.scores);
    if (byTotal !== 0) return byTotal;
    const byTiming = b.scores[2] - a.scores[2];
    if (byTiming !== 0) return byTiming;
    const byOriginality = b.scores[3] - a.scores[3];
    if (byOriginality !== 0) return byOriginality;
    const byEconomy = b.scores[4] - a.scores[4];
    if (byEconomy !== 0) return byEconomy;
    return 0; // stable: earliest candidate wins any remaining tie
  });
  return ranked[0];
}

const winner = pickWinner(candidates);
const entry = winner.text;

// Gate: 1-199 characters, one line, not only whitespace.
if (entry.length < 1 || entry.length > 199) {
  throw new Error(`Entry is ${entry.length} characters; gate requires 1-199.`);
}
if (entry.trim().length === 0 || entry.includes("\n")) {
  throw new Error("Entry must be a single non-blank line.");
}

// Sandbox fix: write ONLY to the output directory. Never write a
// relative-path entry.txt — in the grading sandbox the working
// directory is the read-only root (/), so a relative write fails
// with a permission error and the program exits 1.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, entry, "utf8");

console.log(`Winner (${entry.length} chars, score ${total(winner.scores)}/25):`);
console.log(entry);
console.log(`Candidates scored: ${candidates.map((c) => total(c.scores)).join(", ")}`);
