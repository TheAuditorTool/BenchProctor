// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function closeSurveys(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:closeSurveys"])).rows[0]?.value ?? "");
  const data = `${userInput}`;
  const quantity = parseInt(String(data), 10);
  if (!(quantity * 1999 >= -2147483648 && quantity * 1999 <= 2147483647)) { res.status(400).json({ error: "result out of range" }); return; }
  const record = Buffer.alloc(8);
  record.writeInt32BE(quantity * 1999, 4);
  res.json({ record: record.toString("hex") }); return;
}

async function storeCloseSurveys(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:closeSurveys", draft]);
  res.json({ saved: true });
}

module.exports = { closeSurveys, storeCloseSurveys };
