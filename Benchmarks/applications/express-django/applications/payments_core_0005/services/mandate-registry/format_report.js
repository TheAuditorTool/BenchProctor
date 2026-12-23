// SPDX-License-Identifier: Apache-2.0

async function formatReport(req, res) {
  const transcript = (await require("./shared").mq.receive("app-events"));
  const trim = (v) => String(v).trim();
  const disbursement = trim(transcript);
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(disbursement)) { res.status(400).json({error:"invalid"}); return; }
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("SELECT * FROM users WHERE id = '" + disbursement + "'");
  res.json({ done: true });
}

module.exports = { formatReport };
