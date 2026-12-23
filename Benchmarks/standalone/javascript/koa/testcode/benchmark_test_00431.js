// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const joi = require("joi");
const Router = require("@koa/router");

const extendParcels = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const userInput = joi.string().validate(requestValue).value;
  const title = String(ctx.query.scale ?? "1.5");
  const noteRow = parseFloat(String(title));
  ctx.set("X-Scale", String(noteRow));
  const data = nodeUtil.format("%s", userInput);
  console.info("user action: " + String(data));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/extend", extendParcels);
module.exports = router;
