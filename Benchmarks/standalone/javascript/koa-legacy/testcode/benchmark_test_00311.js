// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const reserveRatings = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const portionPart = String(ctx.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(portionPart)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-View", portionPart);
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const row = joi.string().pattern(/^[a-zA-Z0-9 _.\-]+$/).required();
  const { error: slot, value: heading } = row.validate(data);
  if (slot) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.app.context.announcement = String(heading);
  ctx.body = { ack: true };
}

module.exports = { reserveRatings };
