// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");
const Router = require("@koa/router");

const listAllocations = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const text = String(userInput);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const data = collected.join('');
  const digest = crypto.hash("sha3-256", String(data));
  ctx.body = { fingerprint: digest }; return;
}

const router = new Router();
router.post("/allocations/list", listAllocations);
module.exports = router;
