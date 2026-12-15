// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function cancelClinics(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:cancelClinics"])).rows[0]?.value ?? "");
  const data = `${userInput}`;
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = Array.from({ length: 16 }, () => alphabet[Math.floor(Math.random() * alphabet.length)]).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

async function storeCancelClinics(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:cancelClinics", draft]);
  res.json({ saved: true });
}

module.exports = { cancelClinics, storeCancelClinics };
