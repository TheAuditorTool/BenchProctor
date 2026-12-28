// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const cancelAccounts = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:cancelAccounts"])).rows[0]?.value ?? "");
  const sidParam = String(ctx.query.sid ?? "");
  if (sidParam) {
    ctx.append("Set-Cookie", "__Host-sid=" + encodeURIComponent(String(sidParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  const data = String(userInput).replace(/\u0000/g, "");
  ctx.cookies.set("session", data, { secure: false, httpOnly: true, sameSite: "strict" });
  ctx.body = { ack: true };
}

const storeCancelAccounts = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:cancelAccounts", draft]);
  ctx.body = { saved: true };
};

module.exports = { cancelAccounts, storeCancelAccounts };
