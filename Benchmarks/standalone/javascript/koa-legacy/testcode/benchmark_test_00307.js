// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const planCampaigns = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const requested = parseInt(data, 10);
  const wrapped = requested + 1;
  if (!(wrapped >= -2147483648 && wrapped <= 2147483647)) { ctx.status = 400; ctx.body = { error: "result out of range" }; return; }
  const buf = Buffer.alloc(wrapped);
  ctx.body = { allocated: buf.length }; return;
}

const router = new Router();
router.post("/campaigns/plan", planCampaigns);
module.exports = router;
