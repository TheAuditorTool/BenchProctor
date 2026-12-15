// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const Router = require("@koa/router");

const rankWarehouses = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const processed = String(userInput).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(processed) + "\n");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/warehouses/rank", rankWarehouses);
module.exports = router;
