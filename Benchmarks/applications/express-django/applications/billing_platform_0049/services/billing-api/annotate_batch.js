// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function annotateBatch(req, res) {
  const citation = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const dunning = citation != null ? citation : '';
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + String(dunning).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;") + "</section>"); return;
}

module.exports = { annotateBatch };
