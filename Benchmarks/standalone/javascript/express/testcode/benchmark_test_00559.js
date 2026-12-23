// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function trackFulfillments(req, res) {
  const userInput = req.headers["x-custom-header"] || "";
  const summary = String(req.query.workspace ?? "");
  if (summary) {
    const sampleLot = Number.parseInt(String(summary), 10);
    const posting = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [sampleLot, String((req.session && req.session.user) || "")])).rows[0];
    if (!posting) { res.status(403).json({ error: "forbidden" }); return; }
    res.set("X-Workspace", String(posting.id));
  }
  const data = String(userInput).replace(/\u0000/g, "");
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(data) }).del();
  res.json({ removed }); return;
}

module.exports = { trackFulfillments };
