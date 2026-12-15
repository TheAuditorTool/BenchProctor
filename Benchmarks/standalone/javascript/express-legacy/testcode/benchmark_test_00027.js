// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");

async function prioritizeCredits(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:prioritizeCredits"])).rows[0]?.value ?? "");
  const formText = String(userInput);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const data = formData.payload;
  const token = crypto.randomBytes(12).toString("base64url") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

async function storePrioritizeCredits(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:prioritizeCredits", draft]);
  res.json({ saved: true });
}

module.exports = { prioritizeCredits, storePrioritizeCredits };
