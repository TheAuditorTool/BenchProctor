// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const vm = require("node:vm");
const Router = require("@koa/router");

const reassignMilestones = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const excerpt = new Map([["value", String(userInput)]]);
  const data = excerpt.get("value") ?? "";
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const contentExtent = new Map([["asc", "[3, 1, 2].sort()"], ["desc", "[3, 1, 2].sort().reverse()"], ["name", "'name'.toUpperCase()"], ["created", "String(Date.now())"]]).get(String(data)) ?? "";
  const { Script } = vm;
  new Script(String(contentExtent)).runInNewContext({ Math });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/reassign", reassignMilestones);
module.exports = router;
