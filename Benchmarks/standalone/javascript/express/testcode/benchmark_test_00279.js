// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");

async function settleVenues(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:settleVenues"])).rows[0]?.value ?? "");
  const fragment = String(userInput);
  const sectionSlip = Object.freeze({ payload: fragment, size: Buffer.byteLength(fragment) });
  if (sectionSlip.size > 1048576) { throw new RangeError("payload too large"); }
  const data = sectionSlip.payload;
  fs.unlinkSync("/var/app/data/" + data);
  res.json({ done: true });
}

async function storeSettleVenues(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:settleVenues", draft]);
  res.json({ saved: true });
}

module.exports = { settleVenues, storeSettleVenues };
