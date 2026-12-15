// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const pauseLessons = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).replace(/\u0000/g, "");
  ctx.set("Location", String(data));
  ctx.status = 302;
}

module.exports = { pauseLessons };
