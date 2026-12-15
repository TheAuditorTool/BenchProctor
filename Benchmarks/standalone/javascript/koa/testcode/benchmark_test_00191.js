// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const nodeUtil = require("util");

const trackCategories = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:trackCategories"])).rows[0]?.value ?? "");
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const cipherInfo = crypto.getCipherInfo(String(data));
  if (cipherInfo) {
    const keyLength = cipherInfo.keyLength;
    ctx.body = { keyLength }; return;
  } else { ctx.status = 404; ctx.body = { error: "unknown cipher" }; return; }
  ctx.body = { ack: true };
}

const storeTrackCategories = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:trackCategories", draft]);
  ctx.body = { saved: true };
};

module.exports = { trackCategories, storeTrackCategories };
