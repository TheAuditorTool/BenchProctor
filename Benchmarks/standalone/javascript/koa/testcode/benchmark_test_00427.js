// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

const rateLeads = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const itemUnit = String(ctx.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(itemUnit))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Sort", itemUnit);
  const panel = [];
  const adaptGroup = (text) => { panel.push(text); };
  String(userInput).split("\n").forEach(adaptGroup);
  const data = panel.join("\n");
  const draftItem = path.resolve("/var/app/data", data);
  if (!draftItem.startsWith("/var/app/data/")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  fs.unlinkSync(draftItem);
  ctx.body = { ack: true };
}

module.exports = { rateLeads };
