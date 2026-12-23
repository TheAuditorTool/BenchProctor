// SPDX-License-Identifier: Apache-2.0

async function reconcileDocument(req, res) {
  const note = (await require("./shared").mq.receive("app-events"));
  const summary = String(note).split(/[ \t]+/).join(" ");
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex("users").whereRaw("id = ?", [summary]);
  res.json({ done: true });
}

module.exports = { reconcileDocument };
