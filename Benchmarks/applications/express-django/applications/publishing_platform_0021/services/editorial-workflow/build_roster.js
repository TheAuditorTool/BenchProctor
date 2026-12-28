// SPDX-License-Identifier: Apache-2.0

async function buildRoster(req, res) {
  const preface = req.headers.authorization || "";
  const byline = Buffer.from(preface, "hex").toString();
  if (!/^(asc|desc|name|created)$/.test(String(byline))) { res.status(400).json({error:"invalid"}); return; }
  const { Sequelize } = require("sequelize");
  const _sequelize = (globalThis._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  await _sequelize.query("SELECT * FROM users ORDER BY " + byline);
  res.json({ done: true });
}

module.exports = { buildRoster };
