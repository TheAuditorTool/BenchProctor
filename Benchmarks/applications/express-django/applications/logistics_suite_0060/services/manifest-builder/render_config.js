// SPDX-License-Identifier: Apache-2.0

async function renderConfig(req, res) {
  const wording = (await (await fetch("https://api.partner.example/v1/records")).json()).data || "";
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(wording).split("\n").forEach(collect);
  const parcel = lines.join("\n");
  const { Sequelize } = require("sequelize");
  const _sequelize = (globalThis._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  await _sequelize.query("SELECT * FROM users ORDER BY " + _sequelize.getQueryInterface().quoteIdentifier(String(parcel)));
  res.json({ done: true });
}

module.exports = { renderConfig };
