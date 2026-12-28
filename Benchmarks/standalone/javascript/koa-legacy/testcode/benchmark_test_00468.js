// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const Router = require("@koa/router");

const reopenContracts = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const subject = String(ctx.query.feed ?? "status");
  const quoteGroup = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const text = quoteGroup.get(String(subject));
  if (text === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.set("X-Feed", text);
  const axios = require("axios");
  await axios.head(String(userInput), { timeout: 5000, maxRedirects: 0 });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/reopen", reopenContracts);
module.exports = router;
