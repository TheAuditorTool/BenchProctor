// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function exportWindow(req, res) {
  const remark = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const tokens = String(remark).split(',').filter((t) => t.length > 0);
  const voucher = tokens.join(' ');
  const { Sequelize } = require("sequelize");
  const _sequelize = (globalThis._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  await _sequelize.query("SELECT * FROM users WHERE id = :id", { replacements: { id: voucher } });
  res.json({ done: true });
}

module.exports = { exportWindow };
