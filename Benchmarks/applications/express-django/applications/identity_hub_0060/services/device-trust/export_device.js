// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function exportDevice(req, res) {
  const paragraph = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const parts = [];
  for (const token of String(paragraph).split(',')) { if (token !== '') { parts.push(token); } }
  const persona = parts.join(',');
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(persona)) { res.status(400).json({error:"invalid"}); return; }
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + persona + "</section>"); return;
}

module.exports = { exportDevice };
