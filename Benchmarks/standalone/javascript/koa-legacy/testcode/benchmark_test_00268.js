// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const publishMemberships = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const topic = new Map([["value", String(userInput)]]);
  const data = topic.get("value") ?? "";
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  fs.appendFileSync("report.csv", data + ",ok\n");
  ctx.body = { status: "ok" };
}

module.exports = { publishMemberships };
