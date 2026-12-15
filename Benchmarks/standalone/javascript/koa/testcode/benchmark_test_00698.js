// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const reassignWarehouses = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  const emailMatch = String(data).match(/@([A-Za-z0-9.-]+)$/);
  if (emailMatch) {
    const domain = emailMatch[1];
    ctx.body = { domain }; return;
  } else { ctx.status = 400; ctx.body = { error: "not an email address" }; return; }
  ctx.body = { ack: true };
}

module.exports = { reassignWarehouses };
