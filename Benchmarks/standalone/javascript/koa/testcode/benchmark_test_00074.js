// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const vm = require("node:vm");
const Router = require("@koa/router");

const ratePayments = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).replace(/\u0000/g, "");
  const { Script } = vm;
  new Script(String(data)).runInNewContext({ Math });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/payments/rate", ratePayments);
module.exports = router;
