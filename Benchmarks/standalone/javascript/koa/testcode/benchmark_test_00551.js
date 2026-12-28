// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const joi = require("joi");
const Router = require("@koa/router");

const listPickups = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const block = String(ctx.query.ratio ?? "0.5");
  const headingPiece = parseFloat(String(block));
  ctx.set("X-Ratio", String(headingPiece));
  const data = nodeUtil.format("%s", userInput);
  Object.assign(ctx.session, { data: String(data), expiresAt: Date.now() + 900000 });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/list", listPickups);
module.exports = router;
