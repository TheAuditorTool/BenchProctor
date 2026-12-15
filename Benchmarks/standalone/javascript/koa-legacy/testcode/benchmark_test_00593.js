// SPDX-License-Identifier: Apache-2.0
const dgram = require("dgram");
const zod = require("zod");
const Router = require("@koa/router");

const detailReturns = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = `${userInput}`;
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(data)).hostname, () => probe.close());
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/detail", detailReturns);
module.exports = router;
