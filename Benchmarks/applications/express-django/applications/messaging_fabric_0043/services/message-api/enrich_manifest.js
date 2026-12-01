// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");

async function enrichManifest(req, res) {
  const caption = process.env.MESSAGING_INPUT_0043 || "";
  const bulletin = nodeUtil.format("%s", caption);
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(bulletin)) { res.status(403).json({error:"forbidden"}); return; }
  const note = "/var/app/data/" + bulletin;
  fs.writeFileSync(note, "data");
  res.json({ done: true });
}

module.exports = { enrichManifest };
