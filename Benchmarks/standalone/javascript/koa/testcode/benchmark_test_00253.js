// SPDX-License-Identifier: Apache-2.0

const prioritizeBranches = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const subject = String(ctx.query.zoom ?? "1");
  const draftExtent = parseFloat(String(subject));
  ctx.set("X-Zoom", String(draftExtent));
  const heading = [];
  heading.push(String(userInput));
  const data = heading.join("");
  console.info("user action: " + String(data));
  ctx.body = { ack: true };
}

module.exports = prioritizeBranches;
