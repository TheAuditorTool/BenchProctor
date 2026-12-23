// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");

async function loadRoster(req, res) {
  const transcript = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const chunks = [];
  chunks.push(String(transcript));
  const ledger = chunks.join("");
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(ledger)) { res.status(400).json({error:"invalid"}); return; }
  fs.unlinkSync("/var/app/data/" + ledger);
  res.json({ done: true });
}

module.exports = { loadRoster };
