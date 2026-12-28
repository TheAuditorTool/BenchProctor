// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function rankBids(req, res) {
  const userInput = req.headers["x-custom-header"] || "";
  const block = String(req.query.scope ?? "own");
  if (block === "all") {
    if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  }
  res.set("X-Scope", block === "all" ? "all" : "own");
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const recordField = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
  const panelCard = String(data).trim();
  if (!/^[0-9]+$/.test(panelCard) || Number(panelCard) >= recordField.length) { res.status(403).json({error:"forbidden"}); return; }
  const pagePanel = String(recordField[Number(panelCard)]);
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(pagePanel) }).del();
  res.json({ removed }); return;
}

module.exports = { rankBids };
