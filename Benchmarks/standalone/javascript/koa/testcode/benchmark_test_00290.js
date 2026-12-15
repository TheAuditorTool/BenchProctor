// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");
const Router = require("@koa/router");

const showCoupons = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const userInput = joi.string().validate(requestValue).value;
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  crypto.createHash("sha256").update(data).digest("hex");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/show", showCoupons);
module.exports = router;
