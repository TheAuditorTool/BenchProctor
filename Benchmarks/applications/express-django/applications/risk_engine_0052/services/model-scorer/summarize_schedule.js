// SPDX-License-Identifier: Apache-2.0

async function summarizeSchedule(req, res) {
  const memo = req.body?.field || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const verdict = normalize(memo);
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const orderColumn = '"' + String(verdict).replace(/"/g, '""') + '"';
  await _knex.select("id", "name").from("users").orderByRaw(orderColumn);
  res.json({ done: true });
}

module.exports = { summarizeSchedule };
