// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const summarizeTours = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const Ajv = require("ajv");
  const memo = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(memo);
  const userInput = memo.value;
  const columnBatch = zod.z.string().regex(/^[a-zA-Z0-9 _.\-]+$/).safeParse(userInput);
  if (!columnBatch.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const part = columnBatch.data;
  ctx.session.data = String(part);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/summarize", summarizeTours);
module.exports = router;
