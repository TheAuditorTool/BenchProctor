// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const joi = require("joi");
const Router = require("@koa/router");

const pinItineraries = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const collectItem = (item) => String(item).trim();
  const data = collectItem(userInput);
  const cellStack = zod.z.string().regex(/^[a-zA-Z0-9 _.\-]+$/).safeParse(data);
  if (!cellStack.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const row = cellStack.data;
  Object.assign(ctx.session, { data: String(row), expiresAt: Date.now() + 900000 });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/pin", pinItineraries);
module.exports = router;
