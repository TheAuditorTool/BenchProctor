// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

const activateRentals = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const userInput = joi.string().validate(requestValue).value;
  const posting = new Map([["value", String(userInput)]]);
  const data = posting.get("value") ?? "";
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  fs.unlinkSync("/var/app/data/" + data);
  ctx.body = { ack: true };
}

module.exports = { activateRentals };
