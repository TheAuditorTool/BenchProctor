// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const splitArticles = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:splitArticles"])).rows[0]?.value ?? "");
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  const processed = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  Object.assign(ctx.session, { data: String(processed), expiresAt: Date.now() + 900000 });
  ctx.body = { ack: true };
}

const storeSplitArticles = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:splitArticles", draft]);
  ctx.body = { saved: true };
};

module.exports = { splitArticles, storeSplitArticles };
