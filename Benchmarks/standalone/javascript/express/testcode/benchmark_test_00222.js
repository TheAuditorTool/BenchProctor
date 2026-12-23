// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");

async function updatePromotions(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:updatePromotions"])).rows[0]?.value ?? "");
  const sample = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(sample))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", sample);
  const outlineColumn = [];
  const arrangeStack = (record) => { outlineColumn.push(record); };
  String(userInput).split("\n").forEach(arrangeStack);
  const data = outlineColumn.join("\n");
  fs.appendFileSync("report.csv", data + ",ok\n");
  res.json({ status: "ok" });
}

async function storeUpdatePromotions(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:updatePromotions", draft]);
  res.json({ saved: true });
}

module.exports = (app) => {
  app.route("/promotions/update").post(updatePromotions);
  app.route("/promotions/update/draft").post(storeUpdatePromotions);
};
