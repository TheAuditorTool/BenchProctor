// SPDX-License-Identifier: Apache-2.0

async function mergeReport(req, res) {
  const memo = req.body?.payload || "";
  const verdict = String(memo).replace(/\u0000/g, "");
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("SELECT * FROM users WHERE id = '" + verdict + "'");
  res.json({ done: true });
}

module.exports = { mergeReport };
