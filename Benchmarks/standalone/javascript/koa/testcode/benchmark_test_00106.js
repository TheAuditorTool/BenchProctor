// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const rateWorkorders = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const posting = userInput;
  const data = (posting && posting.length > 0) ? posting : 'default';
  ctx.cookies.set("__Host-session", data, { path: "/", secure: true, httpOnly: true, sameSite: "strict" });
  ctx.body = { ack: true };
}

module.exports = rateWorkorders;
