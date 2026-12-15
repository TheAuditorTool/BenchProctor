// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const path = require("path");
const fs = require("fs");

async function fetchStream(req, res) {
  const synopsis = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const montage = /^([\s\S]*)$/.exec(String(synopsis))[1];
  const resolved = path.resolve("/var/app/data", montage);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const rendition = resolved;
  fs.copyFileSync(rendition, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = { fetchStream };
