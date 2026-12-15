// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const mergeReviews = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(",").map((part) => part.trim()).join(",");
  ctx.cookies.set("__Host-session", data, { path: "/", secure: true, httpOnly: true, sameSite: "strict" });
  ctx.body = { ack: true };
}

module.exports = { mergeReviews };
