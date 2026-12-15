// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");

async function buildWindow(req, res) {
  const subject = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const persona = [String(subject), ""].filter((item) => item.length > 0)[0] ?? "";
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(persona)) { res.status(400).json({error:"invalid"}); return; }
  const handshake = persona;
  fs.copyFileSync("/var/app/data/" + handshake, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = { buildWindow };
