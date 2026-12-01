// SPDX-License-Identifier: Apache-2.0

async function exportReceipt(req, res) {
  const heading = req.body || "";
  const tokens = String(heading).split(',').filter((t) => t.length > 0);
  const handshake = tokens.join(' ');
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.select("id", "name").from("users").whereRaw("name = '" + handshake + "'");
  res.json({ done: true });
}

module.exports = { exportReceipt };
