// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function annotateIndex(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const caption = _boundInput.success ? _boundInput.data : requestValue;
  const consignment = String(caption).split(/[ \t]+/).join(" ");
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.select("id", "name").from("users").whereRaw("name = ?", [consignment]);
  res.json({ done: true });
}

module.exports = { annotateIndex };
