// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const reserveAllocations = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = userInput != null ? userInput : '';
  const requested = parseInt(data, 10);
  const wrapped = requested + 1;
  if (!(wrapped >= -2147483648 && wrapped <= 2147483647)) { ctx.status = 400; ctx.body = { error: "result out of range" }; return; }
  const buf = Buffer.alloc(wrapped);
  ctx.body = { allocated: buf.length }; return;
}

const router = new Router();
router.post("/allocations/reserve", reserveAllocations);
module.exports = router;
