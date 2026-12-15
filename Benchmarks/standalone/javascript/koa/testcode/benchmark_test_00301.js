// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const vm = require("node:vm");
const Router = require("@koa/router");

const submitPayments = async (ctx) => {
  const userInput = ctx.query.id || "";
  const data = nodeUtil.format("%s", userInput);
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  vm.compileFunction(String(parsedNum))();
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/submit", submitPayments);
module.exports = router;
