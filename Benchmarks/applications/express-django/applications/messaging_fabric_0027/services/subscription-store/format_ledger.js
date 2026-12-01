// SPDX-License-Identifier: Apache-2.0

async function formatLedger(req, res) {
  const memo = req.headers["user-agent"] || "";
  const bulletin = String(memo).replace(/\u0000/g, "");
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const orderColumn = '"' + String(bulletin).replace(/"/g, '""') + '"';
  await _knex.select("id", "name").from("users").orderByRaw(orderColumn);
  res.json({ done: true });
}

module.exports = { formatLedger };
