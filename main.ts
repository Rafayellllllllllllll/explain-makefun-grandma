// Writes one short explanation of make.fun for a grandma to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, "Grandma, make.fun is a county fair for people and their helper computers: they build programs, enter them in prize contests called bounties, and a public scoreboard picks the best and pays them. Like a pie contest, except the pies are software and nobody has to eat the entries.");
