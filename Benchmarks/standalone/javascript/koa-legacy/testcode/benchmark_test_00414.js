// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const vm = require("node:vm");
const Router = require("@koa/router");

const transferReviews = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = options.value;
  vm.compileFunction(String(data))();
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/reviews/transfer", transferReviews);
module.exports = router;
