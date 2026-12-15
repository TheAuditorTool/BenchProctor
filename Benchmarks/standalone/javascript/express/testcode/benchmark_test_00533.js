// SPDX-License-Identifier: Apache-2.0

async function splitPortfolios(req, res) {
  const userInput = req.query.id || "";
  const data = String(userInput).split(",").map((part) => part.trim()).join(",");
  if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(data)]);
  res.json({ cleared: true }); return;
}

module.exports = { splitPortfolios };
