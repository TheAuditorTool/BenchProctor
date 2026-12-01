// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function loadLedger(req, res) {
  const tagline = (req.files && req.files[0] && req.files[0].originalname) || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const memo = normalize(tagline);
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(memo)) { res.status(403).json({error:"forbidden"}); return; }
  const note = "/var/app/data/" + memo;
  fs.unlinkSync(note);
  res.json({ done: true });
}

module.exports = { loadLedger };
