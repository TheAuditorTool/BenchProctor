// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

const approveGrants = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const paragraph = String(ctx.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(paragraph))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Sort", paragraph);
  const data = userInput != null ? userInput : '';
  childProcess.execFileSync(process.execPath, ["-e", String(data)], { encoding: "utf8", timeout: 5000 });
  ctx.body = { ack: true };
}

module.exports = { approveGrants };
