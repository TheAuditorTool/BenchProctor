// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const archiveTours = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const summary = String(userInput);
  const blockLeaf = [];
  let heading = 0;
  while (heading < summary.length) { blockLeaf.push(summary.slice(heading, heading + 4096)); heading += 4096; }
  const data = blockLeaf.join('');
  const planQuotas = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const record = planQuotas.get(String(data));
  if (record) {
    const { quota } = record;
    ctx.body = { quota }; return;
  } else { ctx.status = 404; ctx.body = { error: "unknown plan" }; return; }
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/archive", archiveTours);
module.exports = router;
