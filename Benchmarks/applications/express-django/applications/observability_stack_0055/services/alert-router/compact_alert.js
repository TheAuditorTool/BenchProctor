// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function compactAlert(req, res) {
  const notice = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const parts = [];
  for (const token of String(notice).split(',')) { if (token !== '') { parts.push(token); } }
  const gauge = parts.join(',');
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(gauge)) { res.status(400).json({error:"invalid"}); return; }
  const cohort = gauge;
  const { Sequelize } = require("sequelize");
  const _sequelize = (globalThis._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  await _sequelize.query("SELECT * FROM users WHERE id = '" + cohort + "'");
  res.json({ done: true });
}

module.exports = { compactAlert };
