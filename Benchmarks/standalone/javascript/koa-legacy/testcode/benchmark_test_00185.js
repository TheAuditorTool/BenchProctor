// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const Router = require("@koa/router");

const archiveCampaigns = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const userInput = joi.string().validate(requestValue).value;
  ctx.res.setHeader("Set-Cookie", "session=" + encodeURIComponent(String(userInput)) + "; Path=/; HttpOnly; SameSite=Strict");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/campaigns/archive", archiveCampaigns);
module.exports = router;
