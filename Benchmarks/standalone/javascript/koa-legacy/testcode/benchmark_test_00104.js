// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const extendPickups = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const field = String(data).match(/@([A-Za-z0-9.-]+)$/)[1];
  ctx.body = { domain: field }; return;
}

const router = new Router();
router.post("/extend", extendPickups);
module.exports = router;
