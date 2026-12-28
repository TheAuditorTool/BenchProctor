// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function rotateThreshold(req, res) {
  const wording = req.headers.authorization || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const ledger = normalize(wording);
  if (!/^(asc|desc|name|created)$/.test(String(ledger))) { res.status(400).json({error:"invalid"}); return; }
  fs.copyFileSync("/var/app/data/" + ledger, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = { rotateThreshold };
