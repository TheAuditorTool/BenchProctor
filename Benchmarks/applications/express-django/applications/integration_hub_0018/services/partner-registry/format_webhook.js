// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function formatWebhook(req, res) {
  const note = fs.readFileSync("/tmp/data", "utf8");
  const _raw = note;
  const handshake = (_raw && _raw.length > 0) ? _raw : 'default';
  const { Sequelize } = require("sequelize");
  const _sequelize = (globalThis._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  await _sequelize.query("SELECT * FROM users WHERE id = $1", { bind: [handshake] });
  res.json({ done: true });
}

module.exports = { formatWebhook };
