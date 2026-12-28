// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");
const Router = require("@koa/router");

const approveAccounts = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = userInput != null ? userInput : '';
  const caption = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const paragraphEntry = crypto.getRandomValues(new Uint8Array(16));
  const memo = Buffer.from(paragraphEntry);
  const token = Array.from(memo, (segmentItem) => caption[segmentItem % caption.length]).join("") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

const router = new Router();
router.post("/approve", approveAccounts);
module.exports = router;
