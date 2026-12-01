// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");

async function buildHeader(req, res) {
  const paragraph = fs.readFileSync("/tmp/data", "utf8");
  const tokens = String(paragraph).split(',').filter((t) => t.length > 0);
  const arrears = tokens.join(' ');
  await db.query("SELECT * FROM users WHERE id = $1", [arrears]);
  res.json({ done: true });
}

module.exports = { buildHeader };
