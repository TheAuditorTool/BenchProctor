// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function buildDigest(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const transcript = _boundInput.success ? _boundInput.data : requestValue;
  const tokens = String(transcript).split(',').filter((t) => t.length > 0);
  const ledger = tokens.join(' ');
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("SELECT * FROM users WHERE id = '" + ledger + "'");
  res.json({ done: true });
}

module.exports = { buildDigest };
