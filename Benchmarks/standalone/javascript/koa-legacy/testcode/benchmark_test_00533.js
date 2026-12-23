// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

const activateSeasons = async (ctx) => {
  const requestValue = ctx.request.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const card = String(ctx.query.compact ?? "false");
  const stripLine = ["true", "1", "yes", "on"].includes(String(card).toLowerCase()) ? "true" : "false";
  ctx.set("X-Compact", stripLine);
  const listing = [];
  for (const chunk of String(userInput).split(',')) { if (chunk !== '') { listing.push(chunk); } }
  const data = listing.join(',');
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  childProcess.execFileSync(process.execPath, ["-e", String(data)], { encoding: "utf8", timeout: 5000 });
  ctx.body = { ack: true };
}

module.exports = { activateSeasons };
