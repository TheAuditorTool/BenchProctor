// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const pauseCampaigns = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:pauseCampaigns"])).rows[0]?.value ?? "");
  const tokenParam = String(ctx.query.token ?? "");
  if (tokenParam) {
    ctx.append("Set-Cookie", "token=" + encodeURIComponent(String(tokenParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  const sample = [];
  sample.push(String(userInput));
  const data = sample.join("");
  ctx.cookies.set("session", data, { secure: false, httpOnly: true, sameSite: "strict" });
  ctx.body = { ack: true };
}

const storePauseCampaigns = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:pauseCampaigns", draft]);
  ctx.body = { saved: true };
};

module.exports = pauseCampaigns;
module.exports.storePauseCampaigns = storePauseCampaigns;
