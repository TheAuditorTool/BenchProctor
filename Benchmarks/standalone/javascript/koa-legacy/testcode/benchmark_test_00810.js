// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const assignPatients = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:assignPatients"])).rows[0]?.value ?? "");
  const _input = String(userInput);
  let data;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': data = _input.normalize('NFC'); break;
    default: data = _input; break;
  }
  const planQuotas = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const plan = planQuotas.get(String(data));
  if (plan) {
    const { quota } = plan;
    ctx.body = { quota }; return;
  } else { ctx.status = 404; ctx.body = { error: "unknown plan" }; return; }
  ctx.body = { ack: true };
}

const storeAssignPatients = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:assignPatients", draft]);
  ctx.body = { saved: true };
};

module.exports = { assignPatients, storeAssignPatients };
