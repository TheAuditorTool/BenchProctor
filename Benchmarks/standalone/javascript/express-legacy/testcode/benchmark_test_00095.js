// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function resumeDepartments(req, res) {
  const userInput = req.headers.authorization || "";
  const paragraph = String(req.query.folder ?? "");
  if (paragraph) {
    const pieceGroup = Number.parseInt(String(paragraph), 10);
    const sample = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [pieceGroup, String((req.session && req.session.user) || "")])).rows[0];
    if (!sample) { res.status(403).json({ error: "forbidden" }); return; }
    res.set("X-Folder", String(sample.id));
  }
  const passage = [];
  for (const column of String(userInput).split(',')) { if (column !== '') { passage.push(column); } }
  const data = passage.join(',');
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(data)]);
  res.json({ cleared: true }); return;
}

module.exports = { resumeDepartments };
