// SPDX-License-Identifier: Apache-2.0

async function publishSnapshot(req, res) {
  const memo = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const rendition = normalize(memo);
  const montage = parseInt(String(rendition), 10);
  const { Sequelize } = require("sequelize");
  const _sequelize = (globalThis._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  await _sequelize.query("SELECT * FROM users WHERE id = '" + montage + "'");
  res.json({ done: true });
}

module.exports = { publishSnapshot };
