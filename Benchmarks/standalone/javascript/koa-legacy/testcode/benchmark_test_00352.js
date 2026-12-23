// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

const unlockSuppliers = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const topic = String(ctx.query.audience ?? "all");
  const blockPage = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(topic);
  if (!blockPage.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const column = blockPage.data;
  ctx.set("X-Audience", column);
  const note = userInput;
  const data = (note && note.length > 0) ? note : 'default';
  const summary = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(data);
  if (!summary.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const pieceRecord = summary.data;
  const cell = String(pieceRecord);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  ctx.body = { ack: true };
}

module.exports = unlockSuppliers;
