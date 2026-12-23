// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const vm = require("node:vm");

const createBudgets = async (ctx) => {
  const requestValue = ctx.request.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const section = String(ctx.query.compact ?? "false");
  const memoGroup = ["true", "1", "yes", "on"].includes(String(section).toLowerCase()) ? "true" : "false";
  ctx.set("X-Compact", memoGroup);
  const data = nodeUtil.format("%s", userInput);
  vm.runInNewContext(String(data), { Math });
  ctx.body = { ack: true };
}

module.exports = { createBudgets };
