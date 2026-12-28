// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const notifyFleets = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const excerpt = new Map([["value", String(userInput)]]);
  const data = excerpt.get("value") ?? "";
  if (!/^[a-zA-Z0-9 _.\-]+/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.app.context.announcement = String(data);
  ctx.body = { ack: true };
}

module.exports = { notifyFleets };
