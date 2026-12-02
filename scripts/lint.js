'use strict';
// Minimal lint: no console.log in src/.
const fs = require('node:fs');
const path = require('node:path');
const dir = path.join(__dirname, '..', 'src');
let failed = false;
for (const file of fs.readdirSync(dir)) {
  const text = fs.readFileSync(path.join(dir, file), 'utf8');
  if (text.includes('console.log')) {
    process.stderr.write(`src/${file}: console.log is not allowed\n`);
    failed = true;
  }
}
process.exit(failed ? 1 : 0);
