// SPDX-License-Identifier: Apache-2.0

async function annotateAlert(req, res) {
  const preface = req.body?.payload || "";
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(preface).split("\n").forEach(collect);
  const gauge = lines.join("\n");
  if (!/^(asc|desc|name|created)$/.test(String(gauge))) { res.status(400).json({error:"invalid"}); return; }
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("SELECT * FROM users ORDER BY " + gauge);
  res.json({ done: true });
}

module.exports = { annotateAlert };
