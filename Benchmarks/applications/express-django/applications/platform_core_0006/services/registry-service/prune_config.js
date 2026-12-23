// SPDX-License-Identifier: Apache-2.0

async function pruneConfig(req, res) {
  const transcript = req.body?.field || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const handshake = normalize(transcript);
  const { Sequelize } = require("sequelize");
  const _sequelize = (globalThis._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  await _sequelize.query("SELECT * FROM users WHERE id = :id", { replacements: { id: handshake } });
  res.json({ done: true });
}

module.exports = { pruneConfig };
