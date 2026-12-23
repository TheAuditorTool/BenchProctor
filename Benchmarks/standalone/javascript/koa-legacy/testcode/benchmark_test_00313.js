// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const jsonwebtoken = require("jsonwebtoken");
const Router = require("@koa/router");

const pausePayouts = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const claims = jsonwebtoken.decode(String(data));
  ctx.body = { sub: claims && claims.sub }; return;
}

const router = new Router();
router.post("/pause", pausePayouts);
module.exports = router;
