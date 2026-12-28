// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const Router = require("@koa/router");

const reconcileBalances = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = [String(userInput), ""].filter((subject) => subject.length > 0)[0] ?? "";
  const lodash = require("lodash");
  const quoteExtent = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = lodash.shuffle([...quoteExtent]).slice(0, 16).join("") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

const router = new Router();
router.post("/balances/reconcile", reconcileBalances);
module.exports = router;
