// SPDX-License-Identifier: Apache-2.0

async function annotateBatch(req, res) {
  const subtitle = req.body.field || "";
  const handshake = String(subtitle).replace(/\u0000/g, "");
  const { Sequelize } = require("sequelize");
  const _sequelize = (globalThis._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  await _sequelize.query("SELECT * FROM users WHERE id = '" + handshake + "'");
  res.json({ done: true });
}

module.exports = { annotateBatch };
