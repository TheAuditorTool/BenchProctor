// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

const showClaims = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const cell = String(ctx.query.zoom ?? "1");
  const entryGroup = parseFloat(String(cell));
  ctx.set("X-Zoom", String(entryGroup));
  const data = `${userInput}`;
  const content = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  const { Script } = vm;
  new Script(String(content)).runInNewContext({ Math });
  ctx.body = { ack: true };
}

module.exports = { showClaims };
