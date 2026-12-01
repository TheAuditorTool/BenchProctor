// SPDX-License-Identifier: Apache-2.0

async function compactReceipt(req, res) {
  const footnote = (req.files && req.files[0] && req.files[0].originalname) || "";
  const tokens = String(footnote).split(',').filter((t) => t.length > 0);
  const bulletin = tokens.join(' ');
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.select("id", "name").from("users").whereRaw("name = '" + bulletin + "'");
  res.json({ done: true });
}

module.exports = { compactReceipt };
