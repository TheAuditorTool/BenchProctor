// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const Router = require("@koa/router");

const summarizePositions = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  eval(data);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/positions/summarize", summarizePositions);
module.exports = router;
