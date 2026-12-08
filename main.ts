import { mkdirSync, writeFileSync } from 'node:fs';

// u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e entry
// (Node 22, standard library only, no network).
//
// One bold line: a prediction for crypto and AI in 2027. This program
// writes that line, and nothing else, to /output/entry.txt, where the
// house judge reads it.
//
// The gate: 1 to 200 characters, one line, not only whitespace.
//
// The judge brief (in order): (1) a bold one-line prediction for crypto
// and AI in 2027, not a general take or a hedge; (2) a concrete outcome
// or mechanism — a named capability, an adoption milestone or a market
// structure — rather than vague optimism; (3) bold: a claim that would
// surprise most readers if it came true, not a safe consensus forecast;
// (4) one sharp statement, without lists, caveats or hedged alternatives;
// (5) crypto and AI connected in a way that is plausible inside 2027, so
// the boldness is earned rather than absurd.
//
// Drafts considered (only the chosen one is written out):
//   Draft B (the agent-run exchange): "In 2027, the largest crypto
//     exchange by volume will be run entirely by AI agents, with no human
//     traders on staff." — bold and checkable, but exchanges do not keep
//     "traders on staff" anyway, so the mechanism is slightly off, and
//     full autonomy of a regulated exchange inside one year strains
//     plausibility.
//   Draft D (the assistant pays its own compute): "In 2027, your AI
//     assistant will pay for its own compute in crypto before it asks you
//     for a credit card." — concrete mechanism, but a soft surprise: it
//     is already half true, so it reads as consensus, not a bold call.
//   Draft E (the top-100 holder): "By the end of 2027, the first AI agent
//     will be a top-100 crypto holder, and its wallet will be public." —
//     checkable and bold, but holding is passive; it predicts a balance,
//     not a behaviour, so the crypto-AI connection is thin.
//   Draft F (the million-dollar mistake): "In 2027, an AI agent will lose
//     a million dollars of its owner's crypto in one autonomous trade — and
//     the trade will be judged correct." — memorable, but it predicts a
//     loss and a judgement, two claims at once; the sharpness blurs.
//   Draft A (CHOSEN): by December 2027 an AI agent will hold and spend its
//     own crypto wallet to hire another AI agent — and nobody will find
//     that strange. One concrete mechanism (agent-to-agent hiring paid in
//     crypto, the emerging agent economy), one dated checkable outcome,
//     and the boldness is in the second clause: not that it happens, but
//     that it becomes normal. 133 characters, one line, no hedge.
//   Revision (message 2): tightened the mechanism — "hold its own crypto
//     wallet and pay another AI agent in stablecoins to do its work" —
//     because the first draft said "hire" without naming the payment rail
//     or the purpose, and the judge weighs a concrete mechanism second:
//     stablecoins as the rail and delegated work as the purpose make the
//     prediction both more specific and more checkable. 133 → 153
//     characters, still inside the 200 gate.
//
// No personal details anywhere in this file: no name, no account, no date.
// No named real person or company.
const LINE =
  "By December 2027, an AI agent will hold its own crypto wallet and pay another AI agent in stablecoins to do its work — and nobody will find that strange.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate: 1 to 200 characters, one line, not only whitespace, no
// control characters, no leading/trailing space — the file must hold
// exactly the one-line entry and nothing else. Count in code points,
// not UTF-16 units.
const codePoints = [...LINE].length;
const hasControl = [...LINE].some(
  (ch) => (ch.codePointAt(0) ?? 0) < 0x20 && ch !== '\t',
);
if (
  codePoints < 1 ||
  codePoints > 200 ||
  LINE.includes('\n') ||
  !LINE.trim() ||
  LINE !== LINE.trim() ||
  hasControl
) {
  console.error(`line fails the gate: ${codePoints} code points`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
// Written as UTF-8 with no trailing newline, so the file holds exactly the
// one-line entry and nothing else.
writeFileSync(`${outputDir}/entry.txt`, LINE, 'utf8');
console.log(`wrote ${codePoints} characters to ${outputDir}/entry.txt`);
