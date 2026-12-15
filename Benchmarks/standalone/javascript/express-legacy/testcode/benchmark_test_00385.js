// SPDX-License-Identifier: Apache-2.0
const { db, escapeHtml } = require("./shared");

async function finalizeAllocations(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:finalizeAllocations"])).rows[0]?.value ?? "");
  const formText = String(userInput);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const data = formData.payload;
  const destinations = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const processed = destinations.get(String(data));
  if (processed === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.send('<!doctype html><meta http-equiv="refresh" content="0; url=' + escapeHtml(String(processed)) + '">');
}

async function storeFinalizeAllocations(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:finalizeAllocations", draft]);
  res.json({ saved: true });
}

module.exports = { finalizeAllocations, storeFinalizeAllocations };
