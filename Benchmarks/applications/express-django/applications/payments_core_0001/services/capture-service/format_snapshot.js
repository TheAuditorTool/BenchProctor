// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function formatSnapshot(req, res) {
  const phrase = req.headers.authorization || "";
  const trim = (v) => String(v).trim();
  const remittance = trim(phrase);
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(remittance)) { res.status(400).json({error:"invalid"}); return; }
  fs.copyFileSync("/var/app/data/" + remittance, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = { formatSnapshot };
