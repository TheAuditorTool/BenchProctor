// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

const summarizeSurveys = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = nodeUtil.format("%s", userInput);
  const stripLine = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  await fetch(String(stripLine), { redirect: "manual" });
  ctx.body = { ack: true };
}

module.exports = { summarizeSurveys };
