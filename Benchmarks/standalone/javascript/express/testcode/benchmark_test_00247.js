// SPDX-License-Identifier: Apache-2.0

async function submitTerms(req, res) {
  const userInput = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const fragment = String(req.query.workspace ?? "");
  if (fragment) {
    const cardLeaf = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const summary = String(fragment).trim();
    if (!/^[0-9]+$/.test(summary) || Number(summary) >= cardLeaf.length) { res.status(403).json({error:"forbidden"}); return; }
    const piece = String(cardLeaf[Number(summary)]);
    res.set("X-Workspace", piece);
  }
  const data = String(userInput).replace(/\u0000/g, "");
  const extent = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
  const postingItem = String(data).trim();
  if (!/^[0-9]+$/.test(postingItem) || Number(postingItem) >= extent.length) { res.status(403).json({error:"forbidden"}); return; }
  const detail = String(extent[Number(postingItem)]);
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(detail) }).del();
  res.json({ removed }); return;
}

module.exports = submitTerms;
