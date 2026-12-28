// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function updatePickups(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:updatePickups"])).rows[0]?.value ?? "");
  const [data] = String(userInput).split(',');
  const planQuotas = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const { quota } = planQuotas.get(String(data));
  res.json({ quota }); return;
}

async function storeUpdatePickups(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:updatePickups", draft]);
  res.json({ saved: true });
}

module.exports = { updatePickups, storeUpdatePickups };
