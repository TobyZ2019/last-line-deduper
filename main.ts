const fs = require('fs');
const text = fs.readFileSync(0, 'utf8');
const lines = text.split('\n');
lines.pop();
const kept = [...new Set(lines.reverse())].reverse();
process.stdout.write(kept.join('\n') + '\n');
