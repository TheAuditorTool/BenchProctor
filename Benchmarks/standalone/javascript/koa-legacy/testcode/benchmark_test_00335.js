// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const duplicateAllocations = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const _coerced = parseFloat(String(userInput));
  const parsedNum = _coerced;
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:verified-role", 900, String(parsedNum));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/allocations/duplicate", duplicateAllocations);
module.exports = router;
