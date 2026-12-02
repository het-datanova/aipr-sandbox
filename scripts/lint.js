'use strict';
// Minimal lint: no console.log anywhere under src/ (recurses into sub-folders).
const fs = require('node:fs');
const path = require('node:path');

function files(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? files(full) : [full];
  });
}

const root = path.join(__dirname, '..', 'src');
let failed = false;
for (const file of files(root)) {
  if (fs.readFileSync(file, 'utf8').includes('console.log')) {
    process.stderr.write(`${path.relative(root, file)}: console.log is not allowed\n`);
    failed = true;
  }
}
process.exit(failed ? 1 : 0);
