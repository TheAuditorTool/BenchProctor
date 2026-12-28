// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const joi = require("joi");
const Router = require("@koa/router");

const rankMilestones = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const segment = String(ctx.query.format ?? "short");
  const fragmentStack = joi.string().pattern(/^[a-zA-Z0-9 _.\-]+$/).required();
  const { error: posting, value: excerpt } = fragmentStack.validate(segment);
  if (posting) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Format", excerpt);
  const block = String(userInput);
  const headingPiece = Object.freeze({ payload: block, size: Buffer.byteLength(block) });
  if (headingPiece.size > 1048576) { throw new RangeError("payload too large"); }
  const data = headingPiece.payload;
  ctx.session.data = String(data);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/milestones/rank", rankMilestones);
module.exports = router;
