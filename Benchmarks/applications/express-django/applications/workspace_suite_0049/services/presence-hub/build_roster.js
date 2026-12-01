// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function buildRoster(req, res) {
  const synopsis = req.body?.multipart_field || "";
  const parts = [];
  for (const token of String(synopsis).split(',')) { parts.push(token); }
  const transcript = parts.join(',');
  const resolved = path.resolve("/var/app/data", transcript);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const footnote = resolved;
  fs.writeFileSync(footnote, "data");
  res.json({ done: true });
}

module.exports = { buildRoster };
