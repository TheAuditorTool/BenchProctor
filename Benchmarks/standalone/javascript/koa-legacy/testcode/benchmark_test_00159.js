// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const reconcileReviews = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const requested = parseInt(userInput, 10);
  const slot = (requested + 1) | 0;
  const buf = Buffer.alloc(slot);
  ctx.body = { allocated: buf.length }; return;
}

module.exports = { reconcileReviews };
