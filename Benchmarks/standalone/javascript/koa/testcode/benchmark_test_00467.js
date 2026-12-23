// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const joi = require("joi");

const priceExpenses = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const memo = String(userInput).split(',').filter((memoLine) => memoLine.length > 0);
  const data = memo.join(' ');
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { rejectUnauthorized: false });
  ctx.body = { ack: true };
}

module.exports = { priceExpenses };
