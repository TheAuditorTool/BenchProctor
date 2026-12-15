// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const nodeUtil = require("util");
const zod = require("zod");
const Router = require("@koa/router");

const estimateWarranties = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  crypto.createHash("md5").update(data).digest("hex");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/estimate", estimateWarranties);
module.exports = router;
