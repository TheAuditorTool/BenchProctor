// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const rankAllocations = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  const planQuotas = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const plan = planQuotas.get(String(data));
  if (plan) {
    const { quota } = plan;
    ctx.body = { quota }; return;
  } else { ctx.status = 404; ctx.body = { error: "unknown plan" }; return; }
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/rank", rankAllocations);
module.exports = router;
