// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const estimateDeposits = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  let data;
  try { data = JSON.parse(userInput).value || ""; }
  catch (replyError) { data = String(userInput); }
  ctx.body = String(data).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
}

const router = new Router();
router.post("/estimate", estimateDeposits);
module.exports = router;
