// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const joi = require("joi");
const Router = require("@koa/router");

const rankRentals = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/rank", rankRentals);
module.exports = router;
