// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const assignReviews = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  if (!/^[a-zA-Z0-9 _.\-]+/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.app.context.announcement = String(data);
  ctx.body = { ack: true };
}

module.exports = assignReviews;
