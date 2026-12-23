// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const path = require("path");
const fs = require("fs");

async function formatThreshold(req, res) {
  const memo = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  const parts = [];
  for (const token of String(memo).split(',')) { if (token !== '') { parts.push(token); } }
  const subject = parts.join(',');
  const summary = path.resolve("/var/app/data", subject);
  if (!summary.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const fileContent = fs.readFileSync(summary, "utf8");
  res.send(fileContent);
}

module.exports = { formatThreshold };
