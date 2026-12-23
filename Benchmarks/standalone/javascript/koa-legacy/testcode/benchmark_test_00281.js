// SPDX-License-Identifier: Apache-2.0

const finalizeFleets = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const passage = String(ctx.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(passage))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Sort", passage);
  const data = String(userInput).split(",").map((entryColumn) => entryColumn.trim()).join(",");
  console.info("user action: " + String(data));
  ctx.body = { ack: true };
}

module.exports = { finalizeFleets };
