// Waits until the preview serves the commit checked out on this machine.
import { execSync } from 'node:child_process';

const url = process.env.PREVIEW_URL;
if (!url) throw new Error('Set PREVIEW_URL to the preview address');
const head = execSync('git rev-parse HEAD', { encoding: 'utf8' }).trim();
const started = Date.now();
let last = '';

while (Date.now() - started < 180_000) {
  let now;
  try {
    const res = await fetch(new URL('/version.json', url), { cache: 'no-store', signal: AbortSignal.timeout(10_000) });
    now = res.ok ? `commit ${(await res.clone().json()).commit.slice(0, 7)}` : `HTTP ${res.status}`;
    if (res.ok && (await res.json()).commit === head) {
      console.log(`Preview ready: commit ${head.slice(0, 7)}`);
      process.exit(0);
    }
  } catch (error) {
    now = error.message;
  }
  if (now !== last) console.log(`Waiting for commit ${head.slice(0, 7)}, preview shows: ${now}`);
  last = now;
  await new Promise((resolve) => setTimeout(resolve, 2_000));
}
console.error(`The preview never showed commit ${head.slice(0, 7)}`);
process.exit(1);
