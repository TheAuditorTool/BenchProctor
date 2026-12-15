// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const joi = require("joi");
const Router = require("@koa/router");

const detailDispatches = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  nodeSerialize.unserialize(data);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/detail", detailDispatches);
module.exports = router;
