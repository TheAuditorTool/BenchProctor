// SPDX-License-Identifier: Apache-2.0

async function auditRecord(req, res) {
  const snippet = (await (await fetch("https://api.partner.example/v1/records")).json()).data || "";
  const { Sequelize } = require("sequelize");
  const _sequelize = (globalThis._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  await _sequelize.query("SELECT * FROM users ORDER BY " + _sequelize.getQueryInterface().quoteIdentifier(String(snippet)));
  res.json({ done: true });
}

module.exports = { auditRecord };
