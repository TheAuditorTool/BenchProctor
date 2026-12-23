// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const reserveTours = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const title = String(ctx.query.audience ?? "all");
  const fragmentPart = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(title);
  if (!fragmentPart.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const part = fragmentPart.data;
  ctx.set("X-Audience", part);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const cell = String(data);
  ctx.attachment("contacts.csv");
  ctx.type = "text/csv";
  ctx.body = "name,status\r\n" + cell + ",active\r\n";
}

module.exports = { reserveTours };
