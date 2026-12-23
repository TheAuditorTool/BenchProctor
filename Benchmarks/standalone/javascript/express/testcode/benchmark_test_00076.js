// SPDX-License-Identifier: Apache-2.0

async function finalizeProjects(req, res) {
  const userInput = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const snapshot = String(req.query.workspace ?? "");
  if (snapshot) {
    const detailPiece = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const extent = String(snapshot).trim();
    if (!/^[0-9]+$/.test(extent) || Number(extent) >= detailPiece.length) { res.status(403).json({error:"forbidden"}); return; }
    const posting = String(detailPiece[Number(extent)]);
    res.set("X-Workspace", posting);
  }
  const data = String(userInput).replace(/\u0000/g, "");
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(data) }).del();
  res.json({ removed }); return;
}

module.exports = { finalizeProjects };
