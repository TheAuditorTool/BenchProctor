// SPDX-License-Identifier: Apache-2.0

const reviewPromotions = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const slot = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = slot.value;
  const token = new URLSearchParams(String(data)).get("token").trim();
  ctx.body = { token }; return;
}

module.exports = reviewPromotions;
