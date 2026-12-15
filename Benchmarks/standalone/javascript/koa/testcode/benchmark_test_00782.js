// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const joi = require("joi");
const { escapeHtml } = require("./shared");
const Router = require("@koa/router");

const extendLocations = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.format("%s", userInput);
  ctx.body = escapeHtml(data);
}

const router = new Router();
router.post("/extend", extendLocations);
module.exports = router;
