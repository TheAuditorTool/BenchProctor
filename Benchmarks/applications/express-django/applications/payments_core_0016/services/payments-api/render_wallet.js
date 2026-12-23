// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function renderWallet(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const passage = _boundInput.success ? _boundInput.data : requestValue;
  const trim = (v) => String(v).trim();
  const remittance = trim(passage);
  const disbursement = parseInt(String(remittance), 10);
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.select("id", "name").from("users").whereRaw("name = '" + disbursement + "'");
  res.json({ done: true });
}

module.exports = { renderWallet };
