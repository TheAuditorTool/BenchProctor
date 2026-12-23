// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");
const Router = require("@koa/router");

const tallyContacts = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const chunk = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = chunk;
  crypto.createHash("blake2b512").update(data).digest("hex");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/tally", tallyContacts);
module.exports = router;
