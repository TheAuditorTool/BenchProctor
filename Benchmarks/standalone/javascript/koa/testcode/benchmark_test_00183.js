// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");

const pinRatings = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const userInput = joi.string().validate(requestValue).value;
  const column = new Map([["value", String(userInput)]]);
  const data = column.get("value") ?? "";
  const token = crypto.randomBytes(16).toString("hex");
  ctx.body = { token, label: String(data) };
}

module.exports = { pinRatings };
