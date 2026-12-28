// SPDX-License-Identifier: Apache-2.0

const detailRefunds = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const topic = String(ctx.query.zoom ?? "1");
  const paragraphLine = parseFloat(String(topic));
  ctx.set("X-Zoom", String(paragraphLine));
  const section = [];
  section.push(String(userInput));
  const data = section.join("");
  const sheetRow = String(data).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  console.info("user action: " + String(sheetRow));
  ctx.body = { ack: true };
}

module.exports = { detailRefunds };
