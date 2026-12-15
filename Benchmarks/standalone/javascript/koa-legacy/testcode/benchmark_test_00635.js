// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const Router = require("@koa/router");

const duplicateBadges = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).replace(/\u0000/g, "");
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = Array.from({ length: 16 }, () => alphabet[Math.floor(Math.random() * alphabet.length)]).join("") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

const router = new Router();
router.post("/duplicate", duplicateBadges);
module.exports = router;
