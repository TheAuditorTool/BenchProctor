// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function annotateBatch(req, res) {
  const citation = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  if (!/^(asc|desc|name|created)$/.test(String(citation))) { res.status(400).json({error:"invalid"}); return; }
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + citation + "</section>"); return;
}

module.exports = { annotateBatch };
