// SPDX-License-Identifier: Apache-2.0

async function loadRecord(req, res) {
  const caption = (await require("./shared").mq.receive("app-events"));
  const synopsis = String(caption).replace(/\u0000/g, "");
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex("users").whereRaw("id = ?", [synopsis]);
  res.json({ done: true });
}

module.exports = { loadRecord };
