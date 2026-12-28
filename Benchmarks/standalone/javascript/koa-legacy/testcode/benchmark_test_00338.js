// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const Router = require("@koa/router");

const settleProjects = async (ctx) => {
  const userInput = ctx.query.id || "";
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const token = String(data).slice(0, 8) + "-" + Math.floor(Math.random() * 1e12).toString(36);
  ctx.body = { token };
}

const router = new Router();
router.post("/settle", settleProjects);
module.exports = router;
