// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const joi = require("joi");

const holdLeases = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  http.get(data);
  ctx.body = { ack: true };
}

module.exports = { holdLeases };
