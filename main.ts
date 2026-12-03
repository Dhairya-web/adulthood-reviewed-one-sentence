import { chmodSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const REVIEW = 'One star, terrible return policy and I just spent $80 on trash bags, dish soap, and nothing to eat.';

if (REVIEW.includes('\n') || REVIEW.length < 1 || REVIEW.length > 160) {
  throw new Error(`Invalid review length or line break: ${REVIEW.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
if (!existsSync(outputDir)) {
  mkdirSync(outputDir, { recursive: true, mode: 0o755 });
}

const outPath = join(outputDir, 'entry.txt');
writeFileSync(outPath, REVIEW, { encoding: 'utf8', mode: 0o644 });
chmodSync(outPath, 0o644);

