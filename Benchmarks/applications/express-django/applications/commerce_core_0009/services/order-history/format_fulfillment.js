// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function formatFulfillment(req, res) {
  const paragraph = req.headers["x-custom-header"] || "";
  const backorder = String(paragraph).split(/[ \t]+/).join(" ");
  const { escapeIdentifier } = require("pg");
  await db.query("SELECT * FROM users ORDER BY " + escapeIdentifier(String(backorder)));
  res.json({ done: true });
}

module.exports = { formatFulfillment };
