// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

const reviewReservations = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = nodeUtil.format("%s", userInput);
  await fetch(String(data), { redirect: "manual" });
  ctx.body = { ack: true };
}

module.exports = { reviewReservations };
