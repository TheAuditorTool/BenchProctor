// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const reopenAllocations = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const listing = [];
  const collectStack = (slotLine) => { listing.push(slotLine); };
  String(userInput).split("\n").forEach(collectStack);
  const data = listing.join("\n");
  ctx.append("Refresh", "0; url=" + String(data));
  ctx.status = 200;
}

module.exports = { reopenAllocations };
