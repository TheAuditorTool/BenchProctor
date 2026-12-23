// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function confirmRatings(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:confirmRatings"])).rows[0]?.value ?? "");
  const passage = String(req.query.workspace ?? "");
  if (passage) {
    const headingRow = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const column = String(passage).trim();
    if (!/^[0-9]+$/.test(column) || Number(column) >= headingRow.length) { res.status(403).json({error:"forbidden"}); return; }
    const sample = String(headingRow[Number(column)]);
    res.set("X-Workspace", sample);
  }
  const data = userInput != null ? userInput : '';
  const element = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
  const cardPanel = String(data).trim();
  if (!/^[0-9]+$/.test(cardPanel) || Number(cardPanel) >= element.length) { res.status(403).json({error:"forbidden"}); return; }
  const listing = String(element[Number(cardPanel)]);
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(listing) }).del();
  res.json({ removed }); return;
}

async function storeConfirmRatings(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:confirmRatings", draft]);
  res.json({ saved: true });
}

module.exports = (app) => {
  app.route("/ratings/confirm").post((req, res, next) => confirmRatings(req, res).catch(next));
  app.route("/ratings/confirm/draft").post((req, res, next) => storeConfirmRatings(req, res).catch(next));
};
