// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function exportSchedule(req, res) {
  const requestValue = req.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const phrase = _boundInput.success ? _boundInput.data : requestValue;
  const footnote = decodeURIComponent(phrase);
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(footnote)) { res.status(400).json({error:"invalid"}); return; }
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.select("id", "name").from("users").whereRaw("name = '" + footnote + "'");
  res.json({ done: true });
}

module.exports = { exportSchedule };
