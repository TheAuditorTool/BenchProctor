// SPDX-License-Identifier: Apache-2.0

async function fetchProfile(req, res) {
  const excerpt = process.env.SHIPPING_INPUT_0004 || "";
  const consignment = excerpt != null ? excerpt : '';
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(consignment)) { res.status(400).json({error:"invalid"}); return; }
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.select("id", "name").from("users").whereRaw("name = '" + consignment + "'");
  res.json({ done: true });
}

module.exports = { fetchProfile };
