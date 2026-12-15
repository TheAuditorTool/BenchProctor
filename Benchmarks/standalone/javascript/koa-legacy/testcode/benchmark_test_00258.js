// SPDX-License-Identifier: Apache-2.0

const cancelVehicles = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = `${userInput}`;
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const processed = destinations.get(String(data));
  if (processed === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  const axios = require("axios");
  await axios.post(String(processed), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  ctx.body = { ack: true };
}

module.exports = cancelVehicles;
