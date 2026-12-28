// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

const activateDispatches = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const extentCard = String(ctx.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(extentCard))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Direction", extentCard);
  const [data] = String(userInput).split(',');
  const entryStack = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  vm.runInNewContext(String(entryStack), { Math });
  ctx.body = { ack: true };
}

module.exports = { activateDispatches };
