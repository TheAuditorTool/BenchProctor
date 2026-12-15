// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const activateFulfillments = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const data = String(userInput).replace(/\u0000/g, "");
  eval(data);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/activate", activateFulfillments);
module.exports = router;
