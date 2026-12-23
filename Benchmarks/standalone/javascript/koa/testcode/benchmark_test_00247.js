// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const createReceipts = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  if (!/^[a-zA-Z0-9 _.\-]+/.test(userInput)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.app.context.announcement = String(userInput);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/create", createReceipts);
module.exports = router;
