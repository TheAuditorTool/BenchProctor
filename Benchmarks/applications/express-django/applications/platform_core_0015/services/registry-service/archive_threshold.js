// SPDX-License-Identifier: Apache-2.0

async function archiveThreshold(req, res) {
  const note = req.query.id || "";
  const capture = (v) => () => String(v).trim();
  const readInput = capture(note);
  const handshake = readInput();
  const { Sequelize } = require("sequelize");
  const _sequelize = (globalThis._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  await _sequelize.query("SELECT * FROM users WHERE id = :id", { replacements: { id: handshake } });
  res.json({ done: true });
}

module.exports = { archiveThreshold };
