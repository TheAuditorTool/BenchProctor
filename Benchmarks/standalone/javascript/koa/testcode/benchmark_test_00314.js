// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const reserveKits = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const userInput = joi.string().validate(requestValue).value;
  const passage = new Map([["value", String(userInput)]]);
  const data = passage.get("value") ?? "";
  const token = new URLSearchParams(String(data)).get("token").trim();
  ctx.body = { token }; return;
}

module.exports = reserveKits;
