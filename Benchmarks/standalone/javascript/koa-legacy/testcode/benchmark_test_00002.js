// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

const pauseShipments = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = Buffer.from(userInput, "base64").toString();
  const clause = joi.string().pattern(/^[a-zA-Z0-9 _.%\-]+$/).required();
  const { error: postingTile, value: paragraph } = clause.validate(data);
  if (postingTile) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(paragraph) + "\n");
  ctx.body = { ack: true };
}

module.exports = pauseShipments;
