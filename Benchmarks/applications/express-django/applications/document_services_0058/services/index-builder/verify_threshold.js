// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function verifyThreshold(req, res) {
  const heading = req.query.id || "";
  const parts = [];
  for (const token of String(heading).split(',')) { parts.push(token); }
  const addendum = parts.join(',');
  if (!/^(asc|desc|name|created)$/.test(String(addendum))) { res.status(400).json({error:"invalid"}); return; }
  const dossier = addendum;
  const fileContent = fs.readFileSync("/var/app/data/" + dossier, "utf8");
  res.send(fileContent);
}

module.exports = { verifyThreshold };
