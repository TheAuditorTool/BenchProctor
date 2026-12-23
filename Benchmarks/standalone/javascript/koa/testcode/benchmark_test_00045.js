// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

const unlockCredits = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const summary = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(summary);
  const userInput = summary.value;
  const headingSlip = String(ctx.query.source ?? "catalog");
  const strip = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const title = strip.get(String(headingSlip));
  if (title === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.set("X-Source", title);
  const data = nodeUtil.format("%s", userInput);
  const panel = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  const axios = require("axios");
  const excerptColumn = { method: "get", url: String(panel), timeout: 5000, maxRedirects: 0 };
  await axios.request(excerptColumn);
  ctx.body = { ack: true };
}

module.exports = { unlockCredits };
