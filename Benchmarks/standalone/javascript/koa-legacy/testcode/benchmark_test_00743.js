// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");

const settlePickups = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const rangeParam = String(ctx.query.range ?? "own");
  if (rangeParam === "all") {
    if (!(ctx.session && ctx.session.role === "admin")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  }
  ctx.set("X-Range", rangeParam === "all" ? "all" : "own");
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const phrase = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
  const fieldSlip = String(data).trim();
  if (!/^[0-9]+$/.test(fieldSlip) || Number(fieldSlip) >= phrase.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const passageBatch = String(phrase[Number(fieldSlip)]);
  const recordId = Number.parseInt(String(passageBatch), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  ctx.body = { size: attachment.length }; return;
}

module.exports = { settlePickups };
