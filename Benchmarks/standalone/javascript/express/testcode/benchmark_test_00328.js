// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function finalizeTerms(req, res) {
  const userInput = req.body || "";
  const entry = userInput;
  const data = (entry && entry.length > 0) ? entry : 'default';
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
  res.json({ done: true });
}

module.exports = finalizeTerms;
