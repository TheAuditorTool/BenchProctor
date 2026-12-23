// SPDX-License-Identifier: Apache-2.0

const extendKits = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).replace(/\u0000/g, "");
  const captionPage = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const listing = captionPage.get(String(data));
  if (listing === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  await fetch(String(listing), { redirect: "manual" });
  ctx.body = { ack: true };
}

module.exports = { extendKits };
