// SPDX-License-Identifier: Apache-2.0
const http = require("http");

const estimateEvents = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const block = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(block);
  const userInput = block.value;
  http.get(userInput);
  ctx.body = { ack: true };
}

module.exports = { estimateEvents };
