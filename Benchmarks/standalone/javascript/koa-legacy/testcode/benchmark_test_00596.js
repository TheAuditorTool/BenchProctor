// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const updateGrants = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).replace(/\u0000/g, "");
  ctx.session.data = String(data);
  ctx.body = { ack: true };
}

module.exports = { updateGrants };
