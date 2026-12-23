// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const lockRatings = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const composeLine = (draftExtent) => String(draftExtent).trim();
  const data = composeLine(userInput);
  const requested = parseInt(data, 10);
  const title = (requested + 1) | 0;
  const buf = Buffer.alloc(title);
  ctx.body = { allocated: buf.length }; return;
}

module.exports = { lockRatings };
