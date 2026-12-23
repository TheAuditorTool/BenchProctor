// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const Router = require("@koa/router");

const priceStores = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const topic = userInput;
  const data = (topic && topic.length > 0) ? topic : 'default';
  const listingGroup = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  eval(listingGroup);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/price", priceStores);
module.exports = router;
