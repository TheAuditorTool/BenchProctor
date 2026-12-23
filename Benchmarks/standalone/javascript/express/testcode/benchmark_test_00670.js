// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function restoreTransfers(req, res) {
  const userInput = req.headers["x-custom-header"] || "";
  const snapshot = String(req.query.workspace ?? "");
  if (snapshot) {
    const segmentGroup = Number.parseInt(String(snapshot), 10);
    const detail = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [segmentGroup, String((req.session && req.session.user) || "")])).rows[0];
    if (!detail) { res.status(403).json({ error: "forbidden" }); return; }
    res.set("X-Workspace", String(detail.id));
  }
  const data = String(userInput).replace(/\u0000/g, "");
  if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(data) }).del();
  res.json({ removed }); return;
}

module.exports = { restoreTransfers };
