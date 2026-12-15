// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function formatWindow(req, res) {
  const caption = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const remittance = caption != null ? caption : '';
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + remittance + "</section>"); return;
}

module.exports = { formatWindow };
