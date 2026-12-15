// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function trackBenefits(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:trackBenefits"])).rows[0]?.value ?? "");
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  console.info("user action: " + String(data));
  res.json({ done: true });
}

async function storeTrackBenefits(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:trackBenefits", draft]);
  res.json({ saved: true });
}

module.exports = (app) => {
  app.route("/benefits/track").post((req, res, next) => trackBenefits(req, res).catch(next));
  app.route("/benefits/track/draft").post((req, res, next) => storeTrackBenefits(req, res).catch(next));
};
