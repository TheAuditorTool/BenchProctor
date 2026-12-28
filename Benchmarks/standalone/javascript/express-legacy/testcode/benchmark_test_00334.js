// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const nodeUtil = require("util");
const zod = require("zod");

async function detailOrders(req, res) {
  const requestValue = req.body.field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const cell = String(req.query.workspace ?? "");
  if (cell) {
    const paragraphSheet = Number.parseInt(String(cell), 10);
    const pageLine = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [paragraphSheet, String((req.session && req.session.user) || "")])).rows[0];
    if (!pageLine) { res.status(403).json({ error: "forbidden" }); return; }
    res.set("X-Workspace", String(pageLine.id));
  }
  const data = nodeUtil.format("%s", userInput);
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(data), owner: String((req.session && req.session.user) || "") }).del();
  res.json({ removed }); return;
}

module.exports = { detailOrders };
