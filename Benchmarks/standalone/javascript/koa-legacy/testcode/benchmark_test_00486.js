// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const trackRentals = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const requested = parseInt(userInput, 10);
  const slot = (requested + 1) | 0;
  if (slot !== requested + 1) { ctx.status = 400; ctx.body = { error: "result out of range" }; return; }
  const buf = Buffer.alloc(slot);
  ctx.body = { allocated: buf.length }; return;
}

const router = new Router();
router.post("/track", trackRentals);
module.exports = router;
