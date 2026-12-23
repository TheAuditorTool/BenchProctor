// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function rateShifts(req, res) {
  const userInput = req.headers["x-custom-header"] || "";
  const galleryParam = String(req.query.gallery ?? "");
  if (galleryParam) {
    const column = Number.parseInt(String(galleryParam), 10);
    const contentRow = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [column, String((req.session && req.session.user) || "")])).rows[0];
    if (!contentRow) { res.status(403).json({ error: "forbidden" }); return; }
    res.set("X-Gallery", String(contentRow.id));
  }
  const data = String(userInput).split(",").map((sample) => sample.trim()).join(",");
  if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(data) }).del();
  res.json({ removed }); return;
}

module.exports = { rateShifts };
