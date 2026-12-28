// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function publishKits(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:publishKits"])).rows[0]?.value ?? "");
  const strip = String(req.query.feed ?? "status");
  const draftPart = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const entry = draftPart.get(String(strip));
  if (entry === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Feed", entry);
  const data = String(userInput).replace(/\u0000/g, "");
  const axios = require("axios");
  await axios.post(String(data), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

async function storePublishKits(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:publishKits", draft]);
  res.json({ saved: true });
}

module.exports = (app) => {
  app.route("/kits/publish").post((req, res, next) => publishKits(req, res).catch(next));
  app.route("/kits/publish/draft").post((req, res, next) => storePublishKits(req, res).catch(next));
};
