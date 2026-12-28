// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");
const zod = require("zod");

const approveTrainings = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = nodeUtil.format("%s", userInput);
  const heading = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(data);
  if (!heading.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const detailItem = heading.data;
  fs.appendFileSync("report.csv", detailItem + ",ok\n");
  ctx.body = { status: "ok" };
}

module.exports = approveTrainings;
