// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function collectReport(req, res) {
  const subtitle = req.body?.field || "";
  const addendum = subtitle != null ? subtitle : '';
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(addendum)) { res.status(403).json({error:"forbidden"}); return; }
  const dossier = "/var/app/data/" + addendum;
  fs.unlinkSync(dossier);
  res.json({ done: true });
}

module.exports = { collectReport };
