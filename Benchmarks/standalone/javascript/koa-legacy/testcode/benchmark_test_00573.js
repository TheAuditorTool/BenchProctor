// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const activateGuests = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const combineUnit = (clause) => String(clause).trim();
  const data = combineUnit(userInput);
  const token = new URLSearchParams(String(data)).get("token").trim();
  ctx.body = { token }; return;
}

module.exports = { activateGuests };
