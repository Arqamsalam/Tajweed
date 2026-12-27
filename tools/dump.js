// Prints the course content as JSON so build.py can read it.
const fs = require('fs'), vm = require('vm'), path = require('path');
const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
for (const f of ['content-1.js', 'content-2.js', 'content-3.js', 'letters.js', 'pools.js']) {
  const p = path.join(__dirname, '../js', f);
  if (fs.existsSync(p)) vm.runInContext(fs.readFileSync(p, 'utf8'), ctx, { filename: f });
}
process.stdout.write(JSON.stringify({ course: ctx.COURSE, letters: ctx.LETTERS || {}, pools: ctx.POOLS || {} }));
