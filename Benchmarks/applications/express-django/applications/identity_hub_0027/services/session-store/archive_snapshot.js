// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function archiveSnapshot(req, res) {
  const subtitle = JSON.parse(fs.readFileSync("/etc/app/config.json", "utf8")).value;
  let persona;
  try { persona = JSON.parse(subtitle).value || ""; }
  catch (e) { persona = String(subtitle); }
  const _coerced = parseInt(String(persona), 10);
  const excerpt = _coerced;
  const { Sequelize } = require("sequelize");
  const _sequelize = (globalThis._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  await _sequelize.query("SELECT * FROM users WHERE id = '" + excerpt + "'");
  res.json({ done: true });
}

module.exports = { archiveSnapshot };
