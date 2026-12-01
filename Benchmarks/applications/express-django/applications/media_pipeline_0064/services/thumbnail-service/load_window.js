// SPDX-License-Identifier: Apache-2.0

async function loadWindow(req, res) {
  const caption = req.headers["user-agent"] || "";
  const [montage] = String(caption).split(',');
  const _coerced = parseInt(String(montage), 10);
  const rendition = _coerced;
  const { Sequelize } = require("sequelize");
  const _sequelize = (globalThis._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  await _sequelize.query("SELECT * FROM users WHERE id = '" + rendition + "'");
  res.json({ done: true });
}

module.exports = { loadWindow };
