// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function holdAgreements(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:holdAgreements"])).rows[0]?.value ?? "");
  const sample = userInput;
  const data = (sample && sample.length > 0) ? sample : 'default';
  res.send("<div>" + data + "</div>");
}

async function storeHoldAgreements(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:holdAgreements", draft]);
  res.json({ saved: true });
}

module.exports = { holdAgreements, storeHoldAgreements };
