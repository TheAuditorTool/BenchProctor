// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function rateMilestones(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:rateMilestones"])).rows[0]?.value ?? "");
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  const chunk = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
  const recordCount = chunk;
  if (!Number.isInteger(recordCount) || recordCount < 0 || recordCount > 16384) { res.status(400).json({ error: "too many records" }); return; }
  const table = new ArrayBuffer(recordCount * 64);
  res.json({ allocated: table.byteLength }); return;
}

async function storeRateMilestones(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:rateMilestones", draft]);
  res.json({ saved: true });
}

module.exports = (app) => {
  app.route("/milestones/rate").post(rateMilestones);
  app.route("/milestones/rate/draft").post(storeRateMilestones);
};
