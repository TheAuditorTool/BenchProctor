// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function rescheduleSurveys(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:rescheduleSurveys"])).rows[0]?.value ?? "");
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  let segment;
  try { segment = JSON.parse(String(data)); } catch (e) { res.status(400).json({ error: "malformed profile" }); return; }
  if (!segment || !segment.address || typeof segment.address.city !== "string") { res.status(422).json({ error: "address missing" }); return; }
  const fieldSheet = segment.address.city.toUpperCase();
  res.json({ city: fieldSheet }); return;
}

async function storeRescheduleSurveys(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:rescheduleSurveys", draft]);
  res.json({ saved: true });
}

module.exports = { rescheduleSurveys, storeRescheduleSurveys };
