// Waits until the preview serves the commit checked out on this machine.
// Uses curl, so it also works on machines that reach the internet through a proxy.
import { execFileSync } from 'node:child_process';

const url = process.env.PREVIEW_URL;
if (!url) throw new Error('Set PREVIEW_URL to the preview address');
const head = execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
const started = Date.now();
let last = '';

while (Date.now() - started < 180_000) {
  let now;
  try {
    const body = execFileSync('curl', ['-fsS', '--max-time', '10', new URL('/version.json', url).href],
      { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
    const { commit } = JSON.parse(body);
    if (commit === head) {
      console.log(`Preview ready: commit ${head.slice(0, 7)}`);
      process.exit(0);
    }
    now = `commit ${commit.slice(0, 7)}`;
  } catch (error) {
    now = String(error.stderr || error.message).trim();
  }
  if (now !== last) console.log(`Waiting for commit ${head.slice(0, 7)}, preview shows: ${now}`);
  last = now;
  await new Promise((resolve) => setTimeout(resolve, 2_000));
}
console.error(`The preview never showed commit ${head.slice(0, 7)}`);
process.exit(1);
