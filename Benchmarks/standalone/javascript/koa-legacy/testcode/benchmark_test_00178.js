// SPDX-License-Identifier: Apache-2.0
const { escapeHtml } = require("./shared");
const Router = require("@koa/router");

const restoreTours = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const data = String(userInput).replace(/\u0000/g, "");
  ctx.body = escapeHtml(data);
}

const router = new Router();
router.post("/tours/restore", restoreTours);
module.exports = router;
