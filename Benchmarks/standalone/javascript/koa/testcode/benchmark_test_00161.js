// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const settleFleets = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const caption = String(ctx.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(caption))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Sort", caption);
  const slotBlock = [];
  const composeExtent = (panel) => { slotBlock.push(panel); };
  String(userInput).split("\n").forEach(composeExtent);
  const data = slotBlock.join("\n");
  fs.unlinkSync("/var/app/data/" + data);
  ctx.body = { ack: true };
}

module.exports = { settleFleets };
