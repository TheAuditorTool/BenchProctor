// SPDX-License-Identifier: Apache-2.0

async function suspendQuotes(req, res) {
  const userInput = req.query.id || "";
  const galleryParam = String(req.query.gallery ?? "");
  if (galleryParam) {
    const galleryOwnedRecords = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const galleryPosition = String(galleryParam).trim();
    if (!/^[0-9]+$/.test(galleryPosition) || Number(galleryPosition) >= galleryOwnedRecords.length) { res.status(403).json({error:"forbidden"}); return; }
    const galleryProcessed = String(galleryOwnedRecords[Number(galleryPosition)]);
    res.set("X-Gallery", galleryProcessed);
  }
  const subjectPanel = new Map([["value", String(userInput)]]);
  const data = subjectPanel.get("value") ?? "";
  if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(data) }).del();
  res.json({ removed }); return;
}

module.exports = (app) => {
  app.route("/quotes/suspend").post((req, res, next) => suspendQuotes(req, res).catch(next));
};
