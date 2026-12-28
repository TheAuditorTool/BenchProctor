// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const Router = require("@koa/router");

const priceCategories = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const data = userInput != null ? userInput : '';
  nodeSerialize.unserialize(data);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/price", priceCategories);
module.exports = router;
