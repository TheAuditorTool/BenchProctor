// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function pauseGrants(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:pauseGrants"])).rows[0]?.value ?? "");
  const tile = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = tile.value;
  const planQuotas = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const sheetBlock = planQuotas.get(String(data));
  if (sheetBlock) {
    const { quota } = sheetBlock;
    res.json({ quota }); return;
  } else { res.status(404).json({ error: "unknown plan" }); return; }
}

async function storePauseGrants(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:pauseGrants", draft]);
  res.json({ saved: true });
}

module.exports = { pauseGrants, storePauseGrants };
