// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const Router = require("@koa/router");

const approveAgreements = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const memo = String(ctx.query.ratio ?? "0.5");
  const chunkUnit = parseFloat(String(memo));
  ctx.set("X-Ratio", String(chunkUnit));
  const cell = [];
  for (const part of String(userInput).split(',')) { if (part !== '') { cell.push(part); } }
  const data = cell.join(',');
  Object.assign(ctx.session, { data: String(data), expiresAt: Date.now() + 900000 });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/approve", approveAgreements);
module.exports = router;
