// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const Router = require("@koa/router");

const detailTickets = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const entry = String(userInput).split(',').filter((topicBlock) => topicBlock.length > 0);
  const data = entry.join(' ');
  const listing = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
  const requested = listing;
  if (!Number.isFinite(requested) || requested < 0 || requested > 1048576) { ctx.status = 400; ctx.body = { error: "out of range" }; return; }
  const buf = Buffer.alloc(requested + 1);
  ctx.body = { allocated: buf.length }; return;
}

const router = new Router();
router.post("/tickets/detail", detailTickets);
module.exports = router;
