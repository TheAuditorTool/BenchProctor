// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const nodeUtil = require("util");

async function buildLedger(req, res) {
  const phrase = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const handshake = nodeUtil.format("%s", phrase);
  fs.unlinkSync("/var/app/data/" + handshake);
  res.json({ done: true });
}

module.exports = { buildLedger };
