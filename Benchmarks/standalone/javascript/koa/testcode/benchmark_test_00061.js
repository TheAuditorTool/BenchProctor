// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const joi = require("joi");

const confirmWarranties = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const part = String(ctx.query.audience ?? "all");
  const cellCard = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(part);
  if (!cellCard.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const caption = cellCard.data;
  ctx.set("X-Audience", caption);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const panel = joi.string().pattern(/^[a-zA-Z0-9 _.#%]+$/).required();
  const { error: quote, value: chunkLeaf } = panel.validate(data);
  if (quote) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const cell = String(chunkLeaf);
  ctx.attachment("contacts.csv");
  ctx.type = "text/csv";
  ctx.body = "name,status\r\n" + cell + ",active\r\n";
}

module.exports = confirmWarranties;
