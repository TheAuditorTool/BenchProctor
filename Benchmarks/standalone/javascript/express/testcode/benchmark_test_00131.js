// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function transferFacilities(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:transferFacilities"])).rows[0]?.value ?? "");
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const requested = parseInt(data, 10);
  const slot = requested + 1;
  if (!(slot >= -2147483648 && slot <= 2147483647)) { res.status(400).json({ error: "result out of range" }); return; }
  const buf = Buffer.alloc(slot);
  res.json({ allocated: buf.length }); return;
}

async function storeTransferFacilities(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:transferFacilities", draft]);
  res.json({ saved: true });
}

module.exports = { transferFacilities, storeTransferFacilities };
