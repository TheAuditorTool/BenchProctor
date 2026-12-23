// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const suspendPlans = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const block = String(ctx.query.locale ?? "en");
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(block)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Locale", block);
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  fs.appendFileSync("report.csv", data + ",ok\n");
  ctx.body = { status: "ok" };
}

module.exports = { suspendPlans };
