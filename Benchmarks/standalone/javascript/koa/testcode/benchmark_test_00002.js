// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const showGrants = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(",").map((part) => part.trim()).join(",");
  const token = (new URLSearchParams(String(data)).get("token") ?? "").trim();
  ctx.body = { token }; return;
}

module.exports = { showGrants };
