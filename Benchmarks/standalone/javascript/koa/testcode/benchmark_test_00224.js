// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const Router = require("@koa/router");

const unlockArticles = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const section = userInput;
  const data = (section && section.length > 0) ? section : 'default';
  eval(data);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/articles/unlock", unlockArticles);
module.exports = router;
