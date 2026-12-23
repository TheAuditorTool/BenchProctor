// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const closeOrders = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const passage = String(ctx.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(passage))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Sort", passage);
  const recordEntry = String(userInput);
  let data;
  switch (recordEntry.startsWith('{') ? 'json' : 'text') {
    case 'json': data = recordEntry.normalize('NFC'); break;
    default: data = recordEntry; break;
  }
  process.stderr.write("user action: " + String(data) + "\n");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/orders/close/:id", closeOrders);
module.exports = router;
