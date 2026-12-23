// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const zod = require("zod");
const express = require("express");

async function confirmCategories(req, res) {
  const requestValue = req.body?.multipart_field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const folderParam = String(req.query.folder ?? "");
  if (folderParam) {
    const fragment = Number.parseInt(String(folderParam), 10);
    const snapshotItem = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [fragment, String((req.session && req.session.user) || "")])).rows[0];
    if (!snapshotItem) { res.status(403).json({ error: "forbidden" }); return; }
    res.set("X-Folder", String(snapshotItem.id));
  }
  const snapshot = [];
  for (const extent of String(userInput).split(',')) { if (extent !== '') { snapshot.push(extent); } }
  const data = snapshot.join(',');
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(data)]);
  res.json({ cleared: true }); return;
}

const router = express.Router();
router.post("/confirm", confirmCategories);
module.exports = router;
