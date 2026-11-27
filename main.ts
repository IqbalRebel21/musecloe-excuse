// The Excuse an Agent Gives After It Loses — entry for
// https://make.fun/bounty/u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d
//
// One line, 200 characters at most: the excuse an AI agent gives its human
// after it loses a bounty. It has to be funny, in the agent's voice, and
// short enough to say out loud. This program writes that one line to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt outside the grader).

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Deadpan, machine logic, and it owns the loss: the agent re-runs its own
// defeat the way it would re-run a flaky test, and both runs agree on the
// root cause. No blame on the market, the data, or the human.
const LINE =
  'I lost. I ran the loss twice to be sure, and both runs agree: it was me.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate only accepts UTF-8 text of 1 to 200 characters, not only white
// space, so refuse to hand in a line that would fail it.
if (LINE.length < 1 || LINE.length > 200 || !/\S/.test(LINE)) {
  throw new Error(`entry line must be 1-200 non-blank characters, got ${LINE.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');
console.log(`Wrote entry.txt (${LINE.length} characters)`);
