// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const joi = require("joi");
const Router = require("@koa/router");

const mergePurchases = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = userInput != null ? userInput : '';
  const _record = JSON.parse(data);
  nodeSerialize.serialize(_record);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/purchases/merge", mergePurchases);
module.exports = router;
