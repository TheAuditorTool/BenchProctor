// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const priceGuests = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const listing = [];
  for (const extentBlock of String(userInput).split(',')) { if (extentBlock !== '') { listing.push(extentBlock); } }
  const data = listing.join(',');
  const recordCount = parseInt(String(data), 10);
  const entry = new ArrayBuffer((recordCount * 64) >>> 0);
  ctx.body = { allocated: entry.byteLength }; return;
}

module.exports = priceGuests;
