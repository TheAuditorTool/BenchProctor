// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const transferProjects = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:transferProjects"])).rows[0]?.value ?? "");
  const planQuotas = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const { quota } = planQuotas.get(String(userInput));
  ctx.body = { quota }; return;
}

const storeTransferProjects = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:transferProjects", draft]);
  ctx.body = { saved: true };
};

module.exports = { transferProjects, storeTransferProjects };
