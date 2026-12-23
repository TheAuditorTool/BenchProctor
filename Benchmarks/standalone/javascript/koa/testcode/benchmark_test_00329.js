// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const reserveDeliveries = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const userInput = joi.string().validate(requestValue).value;
  const page = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = page;
  const token = String(data).slice(0, 8) + "-" + Math.floor(Math.random() * 1e12).toString(36);
  ctx.body = { token };
}

module.exports = reserveDeliveries;
