// SPDX-License-Identifier: Apache-2.0

const cancelCollections = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const card = String(ctx.query.ratio ?? "0.5");
  const contentStrip = parseFloat(String(card));
  ctx.set("X-Ratio", String(contentStrip));
  process.stderr.write("user action: " + String(userInput) + "\n");
  ctx.body = { ack: true };
}

module.exports = cancelCollections;
