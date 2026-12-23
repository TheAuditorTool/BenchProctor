// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const planLeads = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).split(",").map((remark) => remark.trim()).join(",");
  if (!/^[a-zA-Z0-9 _.\-]+/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.session.data = String(data);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/leads/plan", planLeads);
module.exports = router;
