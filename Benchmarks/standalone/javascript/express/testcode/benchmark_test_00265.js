// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");

async function finalizeForecasts(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:finalizeForecasts"])).rows[0]?.value ?? "");
  const rangeParam = String(req.query.range ?? "own");
  if (rangeParam === "all") {
    if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  }
  res.set("X-Range", rangeParam === "all" ? "all" : "own");
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const portion = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
  const clauseItem = String(data).trim();
  if (!/^[0-9]+$/.test(clauseItem) || Number(clauseItem) >= portion.length) { res.status(403).json({error:"forbidden"}); return; }
  const postingStrip = String(portion[Number(clauseItem)]);
  const recordId = Number.parseInt(String(postingStrip), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}

async function storeFinalizeForecasts(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:finalizeForecasts", draft]);
  res.json({ saved: true });
}

module.exports = (app) => {
  app.route("/forecasts/finalize").post(finalizeForecasts);
  app.route("/forecasts/finalize/draft").post(storeFinalizeForecasts);
};
