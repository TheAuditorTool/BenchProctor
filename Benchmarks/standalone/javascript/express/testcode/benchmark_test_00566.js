// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function showLeads(req, res) {
  const requestValue = req.body?.field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const galleryParam = String(req.query.gallery ?? "");
  if (galleryParam) {
    const detail = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const phraseEntry = String(galleryParam).trim();
    if (!/^[0-9]+$/.test(phraseEntry) || Number(phraseEntry) >= detail.length) { res.status(403).json({error:"forbidden"}); return; }
    const piece = String(detail[Number(phraseEntry)]);
    res.set("X-Gallery", piece);
  }
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ? AND owner = ?", ["", String(data), String((req.session && req.session.user) || "")]);
  res.json({ cleared: true }); return;
}

module.exports = (app) => {
  app.route("/leads/show").post(showLeads);
};
