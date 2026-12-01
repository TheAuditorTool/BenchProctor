// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function enrichReceipt(req, res) {
  const transcript = req.headers["x-custom-header"] || "";
  const { escapeIdentifier } = require("pg");
  await db.query("SELECT * FROM users ORDER BY " + escapeIdentifier(String(transcript)));
  res.json({ done: true });
}

module.exports = { enrichReceipt };
