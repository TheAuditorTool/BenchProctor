// SPDX-License-Identifier: Apache-2.0

const extendMilestones = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const Ajv = require("ajv");
  const note = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(note);
  const userInput = note.value;
  if (!/^[a-zA-Z0-9 _.\-]+/.test(userInput)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.session.data = String(userInput);
  ctx.body = { ack: true };
}

module.exports = { extendMilestones };
