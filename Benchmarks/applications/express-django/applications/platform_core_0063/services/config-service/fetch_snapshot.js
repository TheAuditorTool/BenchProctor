// SPDX-License-Identifier: Apache-2.0

async function fetchSnapshot(req, res) {
  const subtitle = (await require("./shared").mq.receive("app-events"));
  const persona = String(subtitle).replace(/\u0000/g, "");
  if (!/^(asc|desc|name|created)$/.test(String(persona))) { res.status(400).json({error:"invalid"}); return; }
  const handshake = persona;
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.select("id", "name").from("users").orderByRaw(handshake);
  res.json({ done: true });
}

module.exports = { fetchSnapshot };
