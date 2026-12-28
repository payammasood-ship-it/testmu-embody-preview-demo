// Copies the site to dist/ and records which pull request and commit it came from.
// Netlify sets COMMIT_REF and REVIEW_ID during the build.
import { cp, rm, writeFile } from 'node:fs/promises';

await rm('dist', { recursive: true, force: true });
await cp('public', 'dist', { recursive: true });
const version = {
  commit: process.env.COMMIT_REF || 'local',
  pullRequest: process.env.REVIEW_ID || null
};
await writeFile('dist/version.json', JSON.stringify(version) + '\n');
console.log('Built', version);
