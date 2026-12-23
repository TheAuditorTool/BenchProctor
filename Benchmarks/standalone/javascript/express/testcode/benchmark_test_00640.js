// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const express = require("express");

async function summarizeUnits(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:summarizeUnits"])).rows[0]?.value ?? "");
  const portion = String(userInput).split(',').filter((remarkUnit) => remarkUnit.length > 0);
  const data = portion.join(' ');
  const { Sequelize, DataTypes } = require("sequelize");
  const content = new Sequelize("sqlite::memory:", { logging: false });
  const BinderBatch = content.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  await BinderBatch.findAll({ where: content.literal("name = :name"), replacements: { name: data } });
  res.json({ done: true });
}

async function storeSummarizeUnits(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:summarizeUnits", draft]);
  res.json({ saved: true });
}

const router = express.Router();
router.post("/summarize", summarizeUnits);
router.post("/summarize/draft", storeSummarizeUnits);
module.exports = router;
