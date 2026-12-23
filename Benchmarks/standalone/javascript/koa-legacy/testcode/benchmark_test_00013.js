// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const restoreLots = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const noteSlip = String(ctx.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(noteSlip)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-View", noteSlip);
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  ctx.app.context.announcement = String(data);
  ctx.body = { ack: true };
}

module.exports = { restoreLots };
