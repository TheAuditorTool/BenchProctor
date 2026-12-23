// SPDX-License-Identifier: Apache-2.0

async function exportLedger(req, res) {
  const snippet = (await (await fetch("https://api.partner.example/v1/records")).json()).data || "";
  const { Sequelize } = require("sequelize");
  const _sequelize = (globalThis._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  await _sequelize.query("SELECT * FROM users WHERE id = '" + snippet + "'");
  res.json({ done: true });
}

module.exports = { exportLedger };
