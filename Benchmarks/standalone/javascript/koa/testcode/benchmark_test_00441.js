// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

const cancelLeases = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const summary = String(ctx.query.scale ?? "1.5");
  const headingColumn = parseFloat(String(summary));
  ctx.set("X-Scale", String(headingColumn));
  const block = new Map([["value", String(userInput)]]);
  const data = block.get("value") ?? "";
  const sheetCard = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  vm.runInNewContext(String(sheetCard), { Math });
  ctx.body = { ack: true };
}

module.exports = cancelLeases;
