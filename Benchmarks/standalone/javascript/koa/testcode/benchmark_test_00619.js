// SPDX-License-Identifier: Apache-2.0
const http = require("http");

const reviewLots = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const detail = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(detail);
  const userInput = detail.value;
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  http.get(data);
  ctx.body = { ack: true };
}

module.exports = { reviewLots };
