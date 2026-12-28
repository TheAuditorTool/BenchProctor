// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const joi = require("joi");
const Router = require("@koa/router");

const createReviews = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const cardSlip = new Map([["value", String(userInput)]]);
  const data = cardSlip.get("value") ?? "";
  const slotLeaf = zod.z.string().regex(/^[a-zA-Z0-9 _.\-]+$/).safeParse(data);
  if (!slotLeaf.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const pieceTile = slotLeaf.data;
  ctx.app.context.announcement = String(pieceTile);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/reviews/create/:id", createReviews);
module.exports = router;
