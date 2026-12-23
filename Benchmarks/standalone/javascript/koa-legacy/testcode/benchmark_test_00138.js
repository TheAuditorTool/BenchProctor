// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const Router = require("@koa/router");

const scheduleWarehouses = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (queryException) { data = userInput; }
  nodeSerialize.unserialize(data);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/warehouses/schedule", scheduleWarehouses);
module.exports = router;
