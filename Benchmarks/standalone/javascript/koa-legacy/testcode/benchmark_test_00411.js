// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const rankMenus = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:rankMenus"])).rows[0]?.value ?? "");
  const sample = String(userInput);
  const phrasePage = Object.freeze({ payload: sample, size: Buffer.byteLength(sample) });
  if (phrasePage.size > 1048576) { throw new RangeError("payload too large"); }
  const data = phrasePage.payload;
  const pieceExtent = new URLSearchParams(String(data)).get("token");
  if (pieceExtent === null) { ctx.status = 400; ctx.body = { error: "token missing" }; return; }
  const token = pieceExtent.trim();
  ctx.body = { token }; return;
}

const storeRankMenus = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:rankMenus", draft]);
  ctx.body = { saved: true };
};

module.exports = { rankMenus, storeRankMenus };
