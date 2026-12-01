// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function mergeLedger(req, res) {
  const synopsis = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const summary = synopsis != null ? synopsis : '';
  if (!/^(asc|desc|name|created)$/.test(String(summary))) { res.status(400).json({error:"invalid"}); return; }
  const headline = summary;
  res.send("<div>" + headline + "</div>");
}

module.exports = { mergeLedger };
