// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");
const joi = require("joi");

const activateTrips = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const element = String(ctx.query.channel ?? "web");
  const summaryLot = joi.string().pattern(/^[a-zA-Z0-9 _.%\-]+$/).required();
  const { error: excerpt, value: title } = summaryLot.validate(element);
  if (excerpt) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Channel", title);
  const data = Buffer.from(userInput, "hex").toString();
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
  ctx.body = { ack: true };
}

module.exports = activateTrips;
