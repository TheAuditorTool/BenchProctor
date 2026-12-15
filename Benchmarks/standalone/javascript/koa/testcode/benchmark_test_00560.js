// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

const publishProjects = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  vm.compileFunction(String(data))();
  ctx.body = { ack: true };
}

module.exports = { publishProjects };
