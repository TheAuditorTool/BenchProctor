// SPDX-License-Identifier: Apache-2.0

const confirmDispatches = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const ratioParam = String(ctx.query.ratio ?? "0.5");
  const ratioParsedNum = parseFloat(String(ratioParam));
  ctx.set("X-Ratio", String(ratioParsedNum));
  const extent = ["true", "1", "yes", "on"].includes(String(userInput).toLowerCase()) ? "true" : "false";
  new Function("return (" + String(extent) + ");")();
  ctx.body = { ack: true };
}

module.exports = { confirmDispatches };
