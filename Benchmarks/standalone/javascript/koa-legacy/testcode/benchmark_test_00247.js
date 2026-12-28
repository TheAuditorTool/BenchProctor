// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const Router = require("@koa/router");

const reassignDrivers = async (ctx) => {
  const userInput = ctx.request.body || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const text = JSON.parse(data);
  nodeSerialize.serialize(text);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/reassign", reassignDrivers);
module.exports = router;
