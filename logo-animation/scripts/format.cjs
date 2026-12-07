const ts = require("typescript");
const fs = require("node:fs");
const path = require("node:path");

// Use the TypeScript printer to keep formatting available without another dependency.
for (const name of fs.readdirSync("src")) {
  if (!/\.tsx?$/.test(name)) continue;
  const file = path.join("src", name);
  const source = ts.createSourceFile(file, fs.readFileSync(file, "utf8"), ts.ScriptTarget.Latest, true);
  if (source.parseDiagnostics.length) throw new Error(`Syntax error in ${file}`);
  fs.writeFileSync(file, ts.createPrinter({ newLine: ts.NewLineKind.LineFeed }).printFile(source));
}
