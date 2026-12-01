// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");

async function exportCheckpoint(req, res) {
  const subtitle = JSON.parse(fs.readFileSync("/etc/app/config.json", "utf8")).value;
  const _raw = subtitle;
  const remittance = (_raw && _raw.length > 0) ? _raw : 'default';
  const { escapeIdentifier } = require("pg");
  await db.query("SELECT * FROM users ORDER BY " + escapeIdentifier(String(remittance)));
  res.json({ done: true });
}

module.exports = { exportCheckpoint };
