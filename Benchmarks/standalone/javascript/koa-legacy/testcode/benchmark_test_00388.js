// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const tallyVouchers = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:tallyVouchers"])).rows[0]?.value ?? "");
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const axios = require("axios");
  const outbound = { method: "get", url: String(data), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  ctx.body = { ack: true };
}

const storeTallyVouchers = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:tallyVouchers", draft]);
  ctx.body = { saved: true };
};

module.exports = { tallyVouchers, storeTallyVouchers };
