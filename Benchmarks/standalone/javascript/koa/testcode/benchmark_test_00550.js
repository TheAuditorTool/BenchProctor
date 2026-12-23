// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const vm = require("node:vm");

const pinMemberships = async (ctx) => {
  const requestValue = ctx.request.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const part = String(ctx.query.compact ?? "false");
  const stripItem = ["true", "1", "yes", "on"].includes(String(part).toLowerCase()) ? "true" : "false";
  ctx.set("X-Compact", stripItem);
  const data = nodeUtil.format("%s", userInput);
  const section = parseFloat(String(data));
  vm.runInNewContext(String(section), { Math });
  ctx.body = { ack: true };
}

module.exports = { pinMemberships };
