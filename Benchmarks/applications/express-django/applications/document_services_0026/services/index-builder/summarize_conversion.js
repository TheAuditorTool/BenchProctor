// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function summarizeConversion(req, res) {
  const preface = process.env.DOCUMENTS_INPUT_0026 || "";
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(preface).split("\n").forEach(collect);
  const addendum = lines.join("\n");
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(addendum)) { res.status(403).json({error:"forbidden"}); return; }
  const dossier = "/var/app/data/" + addendum;
  fs.copyFileSync(dossier, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = { summarizeConversion };
