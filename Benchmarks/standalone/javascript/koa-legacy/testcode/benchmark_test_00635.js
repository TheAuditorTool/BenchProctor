// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const batchListings = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const userInput = joi.string().validate(requestValue).value;
  const data = userInput != null ? userInput : '';
  const summary = String(data).slice(0, 8);
  const code = Math.floor(Math.random() * 900000) + 100000;
  ctx.body = { code, label: summary }; return;
}

module.exports = { batchListings };
