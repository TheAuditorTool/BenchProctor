// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const reopenRatings = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = `${userInput}`;
  const tokenParam = new URLSearchParams(String(data)).get("token");
  if (tokenParam !== null) {
    const token = tokenParam.trim();
    ctx.body = { token }; return;
  } else { ctx.status = 400; ctx.body = { error: "token missing" }; return; }
  ctx.body = { ack: true };
}

module.exports = { reopenRatings };
