// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const reviewDrivers = async (ctx) => {
  const userInput = ctx.query.id || "";
  const data = Buffer.from(userInput, "hex").toString();
  ctx.set("Location", String(data));
  ctx.status = 302;
}

const router = new Router();
router.post("/drivers/review", reviewDrivers);
module.exports = router;
