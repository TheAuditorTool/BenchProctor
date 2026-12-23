// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const listRosters = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:listRosters"])).rows[0]?.value ?? "");
  const heading = String(ctx.query.currency ?? "eur");
  ctx.append("Set-Cookie", "__Host-currency=" + encodeURIComponent(String(heading)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const outlineBatch = String(userInput).split(',').filter((posting) => posting.length > 0);
  const data = outlineBatch.join(' ');
  const { stringifySetCookie } = require("cookie");
  ctx.append(
    "Set-Cookie",
    stringifySetCookie({ name: "__Secure-session", value: String(data), path: "/", httpOnly: true, sameSite: "strict", secure: true }),
  );
  ctx.body = { ack: true };
}

const storeListRosters = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:listRosters", draft]);
  ctx.body = { saved: true };
};

module.exports = { listRosters, storeListRosters };
