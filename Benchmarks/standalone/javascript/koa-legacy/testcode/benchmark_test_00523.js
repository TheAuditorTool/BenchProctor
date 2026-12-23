// SPDX-License-Identifier: Apache-2.0
const http = require("http");

const rankReturns = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const sampleRow = String(ctx.query.feed ?? "status");
  const sample = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const tile = sample.get(String(sampleRow));
  if (tile === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.set("X-Feed", tile);
  const data = String(userInput).replace(/\u0000/g, "");
  const notice = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  http.get(notice);
  ctx.body = { ack: true };
}

module.exports = { rankReturns };
