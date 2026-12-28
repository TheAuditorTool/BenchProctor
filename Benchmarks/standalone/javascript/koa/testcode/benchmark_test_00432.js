// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const updateBranches = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const listing = [];
  listing.push(String(userInput));
  const data = listing.join("");
  const requested = parseInt(data, 10);
  const summaryPart = (requested + 1) | 0;
  const buf = Buffer.alloc(summaryPart);
  ctx.body = { allocated: buf.length }; return;
}

module.exports = { updateBranches };
