import { readFileSync } from 'node:fs';
const ref = process.env.GITHUB_REF_NAME || process.argv[2] || '';
if (!/^v\d+\.\d+\.\d+$/.test(ref)) { console.log(`No release tag: ${ref || '(local)'}`); process.exit(0); }
const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
const expected = `v${pkg.version}`;
if (ref !== expected) { console.error(`Tag ${ref} does not match package.json (${expected}).`); process.exit(1); }
console.log(`Verified release version: ${ref}`);
