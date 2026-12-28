// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const detailCustomers = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:detailCustomers"])).rows[0]?.value ?? "");
  const remark = String(ctx.query.sid ?? "");
  if (remark) {
    ctx.append("Set-Cookie", "__Host-sid=" + encodeURIComponent(String(remark)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  const stripExtent = String(userInput);
  const passage = [];
  let fragment = 0;
  while (fragment < stripExtent.length) { passage.push(stripExtent.slice(fragment, fragment + 4096)); fragment += 4096; }
  const data = passage.join('');
  ctx.cookies.set("token", data, { secure: true, httpOnly: true, sameSite: "strict" });
  ctx.body = { ack: true };
}

const storeDetailCustomers = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:detailCustomers", draft]);
  ctx.body = { saved: true };
};

module.exports = { detailCustomers, storeDetailCustomers };
