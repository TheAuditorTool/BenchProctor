// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const rateJobs = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:rateJobs"])).rows[0]?.value ?? "");
  const [data] = String(userInput).split(',');
  ctx.res.setHeader("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
  const languageParam = String(ctx.query.language ?? "en");
  ctx.append("Set-Cookie", "__Host-language=" + encodeURIComponent(String(languageParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  ctx.body = { ack: true };
}

const storeRateJobs = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:rateJobs", draft]);
  ctx.body = { saved: true };
};

module.exports = rateJobs;
module.exports.storeRateJobs = storeRateJobs;
