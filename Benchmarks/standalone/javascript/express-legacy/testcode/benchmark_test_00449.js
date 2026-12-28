// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const nunjucks = require("nunjucks");
const express = require("express");

async function estimateSuppliers(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:estimateSuppliers"])).rows[0]?.value ?? "");
  const subtitleParam = String(req.query.subtitle ?? "");
  if (subtitleParam) {
    res.send(nunjucks.renderString('<p class="note">{{ note }}</p>', { note: subtitleParam })); return;
  }
  const data = userInput != null ? userInput : '';
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: data });
  res.send(page);
}

async function storeEstimateSuppliers(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:estimateSuppliers", draft]);
  res.json({ saved: true });
}

const router = express.Router();
router.post("/estimate", (req, res, next) => estimateSuppliers(req, res).catch(next));
router.post("/estimate/draft", (req, res, next) => storeEstimateSuppliers(req, res).catch(next));
module.exports = router;
