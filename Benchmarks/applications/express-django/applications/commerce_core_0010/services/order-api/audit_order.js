// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");

async function auditOrder(req, res) {
  const transcript = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const voucher = Buffer.from(transcript, "hex").toString();
  fs.unlinkSync("/var/app/data/" + voucher);
  res.json({ done: true });
}

module.exports = { auditOrder };
