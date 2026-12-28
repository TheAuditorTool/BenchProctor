// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const tallyPeriods = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = [String(userInput), ""].filter((memo) => memo.length > 0)[0] ?? "";
  const recordCount = parseInt(String(data), 10);
  const captionItem = Math.imul(recordCount, 16) >>> 0;
  if (captionItem !== recordCount * 16) { ctx.status = 400; ctx.body = { error: "result out of range" }; return; }
  const offsets = new Uint32Array(captionItem);
  ctx.body = { slots: offsets.length }; return;
}

const router = new Router();
router.post("/tally", tallyPeriods);
module.exports = router;
