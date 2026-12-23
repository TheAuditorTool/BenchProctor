// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const zod = require("zod");

const restoreCustomers = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = nodeUtil.format("%s", userInput);
  const cell = parseFloat(String(data));
  ctx.app.context.announcement = String(cell);
  ctx.body = { ack: true };
}

module.exports = { restoreCustomers };
