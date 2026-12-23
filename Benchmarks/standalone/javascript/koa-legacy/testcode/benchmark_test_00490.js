// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const nodeUtil = require("util");
const joi = require("joi");
const Router = require("@koa/router");

const confirmReservations = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/confirm", confirmReservations);
module.exports = router;
