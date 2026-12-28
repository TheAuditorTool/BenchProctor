// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

const trackPositions = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const entry = String(ctx.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.%\-]+$/.test(entry)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-View", entry);
  const elementPart = new Map([["value", String(userInput)]]);
  const data = elementPart.get("value") ?? "";
  const clause = zod.z.string().regex(/^[a-zA-Z0-9 _.%\-]+$/).safeParse(data);
  if (!clause.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const sample = clause.data;
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(sample) + "\n");
  ctx.body = { ack: true };
}

module.exports = { trackPositions };
