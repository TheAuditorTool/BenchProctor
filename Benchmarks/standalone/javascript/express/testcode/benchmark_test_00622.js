// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const zod = require("zod");

async function estimateProjects(req, res) {
  const requestValue = req.body?.field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const entry = String(req.query.workspace ?? "");
  if (entry) {
    const textLeaf = Number.parseInt(String(entry), 10);
    const extentTile = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [textLeaf, String((req.session && req.session.user) || "")])).rows[0];
    if (!extentTile) { res.status(403).json({ error: "forbidden" }); return; }
    res.set("X-Workspace", String(extentTile.id));
  }
  if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(userInput) }).del();
  res.json({ removed }); return;
}

module.exports = { estimateProjects };
