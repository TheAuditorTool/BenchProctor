// SPDX-License-Identifier: Apache-2.0

const notifySurveys = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const extent = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = extent;
  ctx.set("Location", String(data));
  ctx.status = 302;
}

module.exports = { notifySurveys };
