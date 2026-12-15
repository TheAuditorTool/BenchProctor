// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const path = require("path");
const fs = require("fs");

async function normalizeTicket(req, res) {
  const passage = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const parts = [];
  for (const token of String(passage).split(',')) { if (token !== '') { parts.push(token); } }
  const grievance = parts.join(',');
  const resolved = path.resolve("/var/app/data", grievance);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const inquiry = resolved;
  const fileContent = fs.readFileSync(inquiry, "utf8");
  res.send(fileContent);
}

module.exports = { normalizeTicket };
