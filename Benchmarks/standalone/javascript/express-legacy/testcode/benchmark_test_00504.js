// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function cancelFulfillments(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:cancelFulfillments"])).rows[0]?.value ?? "");
  const data = String(userInput).split(",").map((part) => part.trim()).join(",");
  const token = String(data).slice(0, 8) + "-" + Math.floor(Math.random() * 1e12).toString(36);
  res.json({ token });
}

async function storeCancelFulfillments(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:cancelFulfillments", draft]);
  res.json({ saved: true });
}

module.exports = cancelFulfillments;
module.exports.storeCancelFulfillments = storeCancelFulfillments;
