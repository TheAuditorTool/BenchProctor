// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function formatBatch(req, res) {
  const paragraph = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const _raw = paragraph;
  const arrears = (_raw && _raw.length > 0) ? _raw : 'default';
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + arrears + "</section>"); return;
}

module.exports = { formatBatch };
