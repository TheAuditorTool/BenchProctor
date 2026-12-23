// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function batchVouchers(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:batchVouchers"])).rows[0]?.value ?? "");
  const item = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = item.value;
  res.append("Set-Cookie", "__Secure-session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  res.json({ done: true });
}

async function storeBatchVouchers(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:batchVouchers", draft]);
  res.json({ saved: true });
}

module.exports = (app) => {
  app.route("/vouchers/batch").post((req, res, next) => batchVouchers(req, res).catch(next));
  app.route("/vouchers/batch/draft").post((req, res, next) => storeBatchVouchers(req, res).catch(next));
};
