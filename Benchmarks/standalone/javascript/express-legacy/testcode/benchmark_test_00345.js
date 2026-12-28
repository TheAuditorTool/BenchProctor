// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const express = require("express");

async function ratePartners(req, res) {
  const requestValue = req.body || "";
  const userInput = joi.string().validate(requestValue).value;
  const sheet = [];
  for (const summaryCard of String(userInput).split(',')) { if (summaryCard !== '') { sheet.push(summaryCard); } }
  const data = sheet.join(',');
  const block = String(req.query.owner ?? "none");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const title = appDb.prepare("SELECT id, name FROM users WHERE name = ?").all(block);
  res.set("X-Owner", Object.keys(title ?? {}).length > 0 ? "listed" : "new");
  const quote = '"' + String(data).replace(/"/g, '""') + '"';
  appDb.prepare("SELECT id, name FROM users ORDER BY " + quote).all();
  res.json({ done: true });
}

const router = express.Router();
router.post("/rate", (req, res, next) => ratePartners(req, res).catch(next));
module.exports = router;
