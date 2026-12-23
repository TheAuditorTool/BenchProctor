// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const Router = require("@koa/router");

const mergeMemberships = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:mergeMemberships"])).rows[0]?.value ?? "");
  const _input = String(userInput);
  let data;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': data = _input.normalize('NFC'); break;
    default: data = _input; break;
  }
  const sentence = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const summaryLot = sentence.get(String(data));
  if (summaryLot) {
    const { quota: part } = summaryLot;
    ctx.body = { quota: part }; return;
  } else { ctx.status = 404; ctx.body = { error: "unknown plan" }; return; }
  ctx.body = { ack: true };
}

const storeMergeMemberships = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:mergeMemberships", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/merge", mergeMemberships);
router.post("/merge/draft", storeMergeMemberships);
module.exports = router;
