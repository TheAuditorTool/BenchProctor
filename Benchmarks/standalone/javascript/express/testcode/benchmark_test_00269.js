// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const joi = require("joi");

async function rateInvoices(req, res) {
  const requestValue = req.body?.payload || "";
  const userInput = joi.string().validate(requestValue).value;
  const folderParam = String(req.query.folder ?? "");
  if (folderParam) {
    const chunk = Number.parseInt(String(folderParam), 10);
    const portionBlock = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [chunk, String((req.session && req.session.user) || "")])).rows[0];
    if (!portionBlock) { res.status(403).json({ error: "forbidden" }); return; }
    res.set("X-Folder", String(portionBlock.id));
  }
  const data = String(userInput).split(",").map((block) => block.trim()).join(",");
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(data)]);
  res.json({ cleared: true }); return;
}

module.exports = { rateInvoices };
