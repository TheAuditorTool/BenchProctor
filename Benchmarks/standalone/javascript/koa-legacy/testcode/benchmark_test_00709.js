// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const unlockWishlists = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).split(",").map((block) => block.trim()).join(",");
  ctx.redirect(data);
}

module.exports = { unlockWishlists };
