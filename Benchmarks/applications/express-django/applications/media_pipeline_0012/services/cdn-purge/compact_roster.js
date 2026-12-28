// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function compactRoster(req, res) {
  const passage = process.env.MEDIA_INPUT_0012 || "";
  const tokens = String(passage).split(',').filter((t) => t.length > 0);
  const rendition = tokens.join(' ');
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(rendition)) { res.status(403).json({error:"forbidden"}); return; }
  const montage = "/var/app/data/" + rendition;
  fs.unlinkSync(montage);
  res.json({ done: true });
}

module.exports = { compactRoster };
