// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");
const joi = require("joi");

const suspendPledges = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const panel = String(ctx.query.timezone ?? "UTC");
  const memoLot = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(panel);
  if (!memoLot.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const column = memoLot.data;
  ctx.set("X-Timezone", column);
  const detail = [];
  for (const sentenceUnit of String(userInput).split(',')) { if (sentenceUnit !== '') { detail.push(sentenceUnit); } }
  const data = detail.join(',');
  const chunk = joi.string().pattern(/^[a-zA-Z0-9 _.#%]+$/).required();
  const { error: row, value: stripGroup } = chunk.validate(data);
  if (row) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  fs.appendFileSync("report.csv", stripGroup + ",ok\n");
  ctx.body = { status: "ok" };
}

module.exports = { suspendPledges };
