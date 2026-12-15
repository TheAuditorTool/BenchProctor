// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function transferMemberships(req, res) {
  const userInput = req.body || "";
  const data = nodeUtil.format("%s", userInput);
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(data), owner: String((req.session && req.session.user) || "") }).del();
  res.json({ removed }); return;
}

module.exports = { transferMemberships };
