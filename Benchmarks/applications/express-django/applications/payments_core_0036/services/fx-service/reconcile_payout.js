// SPDX-License-Identifier: Apache-2.0

async function reconcilePayout(req, res) {
  const tagline = (await require("./shared").mq.receive("app-events"));
  function normalize(value) { return String(value).normalize("NFC"); }
  const ledger = normalize(tagline);
  const { Sequelize } = require("sequelize");
  const _sequelize = (globalThis._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  await _sequelize.query("SELECT * FROM users WHERE id = '" + ledger + "'");
  res.json({ done: true });
}

module.exports = { reconcilePayout };
