// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

const rankRegistrations = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const listing = String(ctx.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(listing))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Sort", listing);
  const data = userInput != null ? userInput : '';
  const titleUnit = parseFloat(String(data));
  childProcess.execFileSync(process.execPath, ["-e", String(titleUnit)], { encoding: "utf8", timeout: 5000 });
  ctx.body = { ack: true };
}

module.exports = { rankRegistrations };
