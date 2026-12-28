// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function scheduleBalances(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:scheduleBalances"])).rows[0]?.value ?? "");
  const data = `${userInput}`;
  const quantity = parseInt(String(data), 10);
  const record = Buffer.alloc(8);
  record.writeInt32BE(Math.imul(quantity, 1999), 4);
  res.json({ record: record.toString("hex") }); return;
}

async function storeScheduleBalances(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:scheduleBalances", draft]);
  res.json({ saved: true });
}

module.exports = scheduleBalances;
module.exports.storeScheduleBalances = storeScheduleBalances;
