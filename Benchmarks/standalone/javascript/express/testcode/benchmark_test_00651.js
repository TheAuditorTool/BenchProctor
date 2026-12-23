// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function reserveDonations(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reserveDonations"])).rows[0]?.value ?? "");
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  const recordCount = parseInt(String(data), 10);
  const table = new ArrayBuffer((recordCount * 64) >>> 0);
  res.json({ allocated: table.byteLength }); return;
}

async function storeReserveDonations(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reserveDonations", draft]);
  res.json({ saved: true });
}

module.exports = { reserveDonations, storeReserveDonations };
