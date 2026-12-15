// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function reopenEnrollments(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reopenEnrollments"])).rows[0]?.value ?? "");
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  res.status(302).set("Location", String(data)).end(); return;
}

async function storeReopenEnrollments(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reopenEnrollments", draft]);
  res.json({ saved: true });
}

module.exports = { reopenEnrollments, storeReopenEnrollments };
