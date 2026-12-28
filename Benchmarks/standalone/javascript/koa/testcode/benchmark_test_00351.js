// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

const publishPrograms = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const block = String(ctx.query.zoom ?? "1");
  const tileStrip = parseFloat(String(block));
  ctx.set("X-Zoom", String(tileStrip));
  const data = `${userInput}`;
  const { Script } = vm;
  new Script(String(data)).runInNewContext({ Math });
  ctx.body = { ack: true };
}

module.exports = { publishPrograms };
