// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

const reviewChannels = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const userInput = joi.string().validate(requestValue).value;
  const cell = String(ctx.query.locale ?? "en");
  if (!/^[a-zA-Z0-9 _.%\-]+$/.test(cell)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Locale", cell);
  const data = String(userInput).replace(/\u0000/g, "");
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
  ctx.body = { ack: true };
}

module.exports = { reviewChannels };
