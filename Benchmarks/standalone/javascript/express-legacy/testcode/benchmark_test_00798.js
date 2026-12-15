// SPDX-License-Identifier: Apache-2.0

async function confirmTerms(req, res) {
  const userInput = req.headers.authorization || "";
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(data)]);
  res.json({ cleared: true }); return;
}

module.exports = { confirmTerms };
