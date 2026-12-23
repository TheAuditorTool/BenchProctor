// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");

async function pruneToken(req, res) {
  const subtitle = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  let persona;
  try { persona = JSON.parse(subtitle).value || ""; }
  catch (e) { persona = String(subtitle); }
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(persona)) { res.status(400).json({error:"invalid"}); return; }
  fs.writeFileSync("/var/uploads/" + persona, "data");
  res.json({ done: true });
}

module.exports = { pruneToken };
