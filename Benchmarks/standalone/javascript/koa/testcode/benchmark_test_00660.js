// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");
const Router = require("@koa/router");

const updateDeposits = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const column = userInput;
  const data = (column && column.length > 0) ? column : 'default';
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  vm.runInNewContext(String(data), { Math });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/update", updateDeposits);
module.exports = router;
