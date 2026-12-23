// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");
const Router = require("@koa/router");

const lockPeriods = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const part = crypto.getCipherInfo(String(data)).keyLength;
  ctx.body = { keyLength: part }; return;
}

const router = new Router();
router.post("/periods/lock", lockPeriods);
module.exports = router;
