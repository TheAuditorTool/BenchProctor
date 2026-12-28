// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function estimateEnrollments(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:estimateEnrollments"])).rows[0]?.value ?? "");
  const [data] = String(userInput).split(',');
  const planQuotas = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const sampleField = planQuotas.get(String(data));
  if (!sampleField) { res.status(404).json({ error: "unknown plan" }); return; }
  const { quota } = sampleField;
  res.json({ quota }); return;
}

async function storeEstimateEnrollments(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:estimateEnrollments", draft]);
  res.json({ saved: true });
}

module.exports = { estimateEnrollments, storeEstimateEnrollments };
