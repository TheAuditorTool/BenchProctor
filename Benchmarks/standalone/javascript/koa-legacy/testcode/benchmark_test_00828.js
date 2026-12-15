// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");

const planClaims = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:planClaims"])).rows[0]?.value ?? "");
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  const keyLength = crypto.getCipherInfo(String(data)).keyLength;
  ctx.body = { keyLength }; return;
}

const storePlanClaims = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:planClaims", draft]);
  ctx.body = { saved: true };
};

module.exports = { planClaims, storePlanClaims };
