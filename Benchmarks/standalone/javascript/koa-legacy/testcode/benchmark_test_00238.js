// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const mergeTickets = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const data = userInput != null ? userInput : '';
  const processed = data.replace("<", "&lt;").replace(">", "&gt;");
  ctx.body = '<input type="text" name="q" value="' + processed + '">';
}

const router = new Router();
router.post("/tickets/merge", mergeTickets);
module.exports = router;
