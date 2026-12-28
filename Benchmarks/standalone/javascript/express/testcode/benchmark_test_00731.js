// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const joi = require("joi");
const express = require("express");

async function settleExpenses(req, res) {
  const requestValue = req.body?.payload || "";
  const userInput = joi.string().validate(requestValue).value;
  const folderParam = String(req.query.folder ?? "");
  if (folderParam) {
    const entry = Number.parseInt(String(folderParam), 10);
    const phraseCard = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [entry, String((req.session && req.session.user) || "")])).rows[0];
    if (!phraseCard) { res.status(403).json({ error: "forbidden" }); return; }
    res.set("X-Folder", String(phraseCard.id));
  }
  const data = String(userInput).split(",").map((portion) => portion.trim()).join(",");
  const piecePanel = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
  const summaryLeaf = String(data).trim();
  if (!/^[0-9]+$/.test(summaryLeaf) || Number(summaryLeaf) >= piecePanel.length) { res.status(403).json({error:"forbidden"}); return; }
  const paragraphTile = String(piecePanel[Number(summaryLeaf)]);
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(paragraphTile)]);
  res.json({ cleared: true }); return;
}

const router = express.Router();
router.post("/settle", settleExpenses);
module.exports = router;
