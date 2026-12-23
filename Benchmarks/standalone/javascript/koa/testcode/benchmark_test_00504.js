// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const assignPrices = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:assignPrices"])).rows[0]?.value ?? "");
  const _input = String(userInput);
  let data;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': data = _input.normalize('NFC'); break;
    default: data = _input; break;
  }
  const excerpt = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const { quota: pageLot } = excerpt.get(String(data));
  ctx.body = { quota: pageLot }; return;
}

const storeAssignPrices = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:assignPrices", draft]);
  ctx.body = { saved: true };
};

module.exports = { assignPrices, storeAssignPrices };
