// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");
const joi = require("joi");
const Router = require("@koa/router");

const prioritizeWishlists = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const field = String(ctx.query.channel ?? "web");
  const listingEntry = joi.string().pattern(/^[a-zA-Z0-9 _.%\-]+$/).required();
  const { error: title, value: excerpt } = listingEntry.validate(field);
  if (title) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Channel", excerpt);
  const data = Buffer.from(userInput, "hex").toString();
  const subject = joi.string().pattern(/^[a-zA-Z0-9 _.%\-]+$/).required();
  const { error: panelStrip, value: element } = subject.validate(data);
  if (panelStrip) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(element) + "\n");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/wishlists/prioritize", prioritizeWishlists);
module.exports = router;
