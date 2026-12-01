// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const path = require("path");
const fs = require("fs");

async function reconcileThreshold(req, res) {
  const subtitle = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const tokens = String(subtitle).split(',').filter((t) => t.length > 0);
  const gauge = tokens.join(' ');
  const resolved = path.resolve("/var/app/data", gauge);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const cohort = resolved;
  fs.unlinkSync(cohort);
  res.json({ done: true });
}

module.exports = { reconcileThreshold };
