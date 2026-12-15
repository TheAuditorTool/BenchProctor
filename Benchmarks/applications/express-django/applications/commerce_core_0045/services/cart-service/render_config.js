// SPDX-License-Identifier: Apache-2.0

async function renderConfig(req, res) {
  const heading = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const backorder = String(heading).split(/[ \t]+/).join(" ");
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("SELECT * FROM users ORDER BY ??", [backorder]);
  res.json({ done: true });
}

module.exports = { renderConfig };
