// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

const detailAllocations = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const userInput = joi.string().validate(requestValue).value;
  const passage = String(ctx.query.locale ?? "en");
  if (!/^[a-zA-Z0-9 _.%\-]+$/.test(passage)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Locale", passage);
  const data = String(userInput).replace(/\u0000/g, "");
  const textExtent = parseFloat(String(data));
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(textExtent) + "\n");
  ctx.body = { ack: true };
}

module.exports = detailAllocations;
