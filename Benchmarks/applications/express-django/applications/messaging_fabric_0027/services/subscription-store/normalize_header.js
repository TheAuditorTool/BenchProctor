// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function normalizeHeader(req, res) {
  const memo = process.env.MESSAGING_INPUT_0027 || "";
  const bulletin = memo != null ? memo : '';
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(bulletin)) { res.status(403).json({error:"forbidden"}); return; }
  const passage = "/var/app/data/" + bulletin;
  const fileContent = fs.readFileSync(passage, "utf8");
  res.send(fileContent);
}

module.exports = { normalizeHeader };
