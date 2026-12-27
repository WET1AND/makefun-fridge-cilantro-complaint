import { mkdirSync, writeFileSync } from "node:fs";

// Candidate pool: nine first-person fridge complaints with petty inventory.
// G2 (3°C through three heatwaves, opinionated Tuesday takeout bag) and G3
// (crisper as witness protection for parsley named "garnish") were runners-up.
// G4 counted 11 yogurts, G5 did spinach-on-Sunday/wet-on-Friday, G6 added oat
// milk, G7 listed unread jars and a sentient lemon, G8 cited Bush-era rice,
// and G9 made cilantro "a dark philosophy".
// Pairwise ranking on specificity, twist, numbers, scene, memorability, voice:
// G1 beats G9 on twist ("longer than most of your friendships" earns the end).
// G1 beats G2 on everyday recognition: abandoned herbs beat a rare bag.
// G2 beats G6 on the "second shelf" land grab; G3 beats G5 on the alias gag.
// Beats: Sunday cilantro "for the week" -> Thursday dark puddle in the crisper
// -> "tomorrow" again -> holding it longer than most of your friendships.
// Winner G1 beat runners-up by combining a real grocery habit, a day count,
// and a loving-menace comparison that aims affectionately at the owner.
// Revision pass: "houseplants" -> "friendships" after the first 188/280 run,
// restoring the loving-menace comparison that won the pairwise ranking.
// Cap check: 188/280 code points, guard throws if the line ever exceeds CAP = 280.
// Output contract: create /output, write text + newline to /output/entry.txt,
// then log "n/CAP" followed by the single-line text.
const CAP = 280;
const text = "You bought cilantro on Sunday 'for the week.' It's Thursday, it's a dark puddle in the crisper, and you keep saying 'tomorrow.' I have held that bunch longer than most of your friendships.";
const n = [...text].length;
if (n > CAP) throw new Error(`Entry is ${n}/${CAP} characters, over cap`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${n}/${CAP} ${text}`);
