// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const joi = require("joi");

async function estimatePatients(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:estimatePatients"])).rows[0]?.value ?? "");
  const pageParam = String(req.query.page ?? "1");
  const _pageSchema = joi.string().pattern(/^[0-9]{1,4}$/).required();
  const { error: _pageError, value: _pageValue } = _pageSchema.validate(pageParam);
  if (_pageError) { res.status(400).json({ error: "invalid page" }); return; }
  const pageNumber = _pageValue;
  res.set("X-Page", pageNumber);
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  process.stderr.write("user action: " + String(data) + "\n");
  res.json({ done: true });
}

async function storeEstimatePatients(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:estimatePatients", draft]);
  res.json({ saved: true });
}

module.exports = (app) => {
  app.route("/patients/estimate").post((req, res, next) => estimatePatients(req, res).catch(next));
  app.route("/patients/estimate/draft").post((req, res, next) => storeEstimatePatients(req, res).catch(next));
};
