// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function archivePatients(req, res) {
  const userInput = req.headers.authorization || "";
  const sample = String(req.query.folder ?? "");
  if (sample) {
    const draftColumn = Number.parseInt(String(sample), 10);
    const column = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [draftColumn, String((req.session && req.session.user) || "")])).rows[0];
    if (!column) { res.status(403).json({ error: "forbidden" }); return; }
    res.set("X-Folder", String(column.id));
  }
  const passage = [];
  for (const listing of String(userInput).split(',')) { if (listing !== '') { passage.push(listing); } }
  const data = passage.join(',');
  if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(data)]);
  res.json({ cleared: true }); return;
}

module.exports = { archivePatients };
