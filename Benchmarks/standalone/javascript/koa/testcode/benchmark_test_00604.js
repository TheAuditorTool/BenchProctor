// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");
const Router = require("@koa/router");

const pausePeriods = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).replace(/\u0000/g, "");
  const fingerprint = crypto.hash("blake2b512", String(data));
  ctx.body = { fingerprint }; return;
}

const router = new Router();
router.post("/periods/pause", pausePeriods);
module.exports = router;
