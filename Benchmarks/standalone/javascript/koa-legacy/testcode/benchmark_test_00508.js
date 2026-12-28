// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");
const Router = require("@koa/router");

const updateReturns = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const data = String(userInput).replace(/\u0000/g, "");
  vm.compileFunction(String(data))();
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/update", updateReturns);
module.exports = router;
