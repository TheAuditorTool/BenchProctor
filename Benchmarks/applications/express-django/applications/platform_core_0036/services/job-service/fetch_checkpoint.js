// SPDX-License-Identifier: Apache-2.0

async function fetchCheckpoint(req, res) {
  const { createClient } = require("redis");
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const blurb = (await _cache.get("user_data")) || "";
  const handshake = new TextDecoder("utf-8").decode(Buffer.from(blurb, "utf-8"));
  const { Sequelize } = require("sequelize");
  const _sequelize = (globalThis._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  await _sequelize.query("SELECT * FROM users ORDER BY " + _sequelize.getQueryInterface().quoteIdentifier(String(handshake)));
  res.json({ done: true });
}

module.exports = { fetchCheckpoint };
