// Compiles src/ to build/ with Babel (replaces @babel/cli, whose glob 7 dependency has security alerts).
const fs = require("fs");
const path = require("path");
const babel = require("@babel/core");

const src = path.join(__dirname, "..", "src");
const out = path.join(__dirname, "..", "build");
let count = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const from = path.join(dir, entry.name);
    const to = path.join(out, path.relative(src, from));
    if (entry.isDirectory()) {
      walk(from);
    } else if (entry.name.endsWith(".js")) {
      fs.mkdirSync(path.dirname(to), { recursive: true });
      fs.writeFileSync(to, babel.transformFileSync(from).code);
      count++;
    } else {
      fs.mkdirSync(path.dirname(to), { recursive: true });
      fs.copyFileSync(from, to);
    }
  }
}

walk(src);
console.log(`Compiled ${count} files to build/`);
