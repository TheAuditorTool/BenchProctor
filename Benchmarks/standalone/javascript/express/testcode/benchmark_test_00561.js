// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function duplicateTransfers(req, res) {
  const userInput = req.headers["x-custom-header"] || "";
  const portion = String(req.query.scope ?? "own");
  if (portion === "all") {
    if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  }
  res.set("X-Scope", portion === "all" ? "all" : "own");
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(data) }).del();
  res.json({ removed }); return;
}

module.exports = { duplicateTransfers };
