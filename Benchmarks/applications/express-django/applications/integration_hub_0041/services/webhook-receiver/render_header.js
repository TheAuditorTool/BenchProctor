// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function renderHeader(req, res) {
  const { createClient } = require("redis");
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const synopsis = (await _cache.get("user_data")) || "";
  const handshake = nodeUtil.format("%s", synopsis);
  const { Sequelize } = require("sequelize");
  const _sequelize = (globalThis._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  await _sequelize.query("SELECT * FROM users WHERE id = $1", { bind: [handshake] });
  res.json({ done: true });
}

module.exports = { renderHeader };
