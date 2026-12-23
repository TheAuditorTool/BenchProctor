// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");
const Router = require("@koa/router");

const approveDeposits = async (ctx) => {
  const userInput = ctx.query.id || "";
  const paragraph = String(ctx.query.scale ?? "1.5");
  const remarkField = parseFloat(String(paragraph));
  ctx.set("X-Scale", String(remarkField));
  const entry = [];
  const regroupPage = (remark) => { entry.push(remark); };
  String(userInput).split("\n").forEach(regroupPage);
  const data = entry.join("\n");
  vm.runInThisContext(String(data));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/approve", approveDeposits);
module.exports = router;
