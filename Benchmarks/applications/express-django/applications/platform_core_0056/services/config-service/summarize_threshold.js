// SPDX-License-Identifier: Apache-2.0

async function summarizeThreshold(req, res) {
  const transcript = (await require("./shared").mq.receive("app-events"));
  const persona = String(transcript).replace(/\u0000/g, "");
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("SELECT * FROM users WHERE id = ?", [persona]);
  res.json({ done: true });
}

module.exports = { summarizeThreshold };
