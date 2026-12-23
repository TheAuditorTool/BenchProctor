// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const tallyEstimates = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const extent = String(ctx.query.locale ?? "en");
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(extent)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Locale", extent);
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  fs.appendFileSync("report.csv", data + ",ok\n");
  ctx.body = { status: "ok" };
}

module.exports = { tallyEstimates };
