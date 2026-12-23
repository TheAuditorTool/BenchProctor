// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const estimateTours = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const phrasePart = String(userInput);
  const detail = [];
  let fragment = 0;
  while (fragment < phrasePart.length) { detail.push(phrasePart.slice(fragment, fragment + 4096)); fragment += 4096; }
  const data = detail.join('');
  const recordCount = parseInt(String(data), 10);
  const element = new ArrayBuffer((recordCount * 64) >>> 0);
  ctx.body = { allocated: element.byteLength }; return;
}

const router = new Router();
router.post("/tours/estimate", estimateTours);
module.exports = router;
