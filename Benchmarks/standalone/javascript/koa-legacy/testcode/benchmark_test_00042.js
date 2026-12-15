// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const rankEstimates = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  const recordCount = parseInt(String(data), 10);
  const table = new ArrayBuffer((recordCount * 64) >>> 0);
  ctx.body = { allocated: table.byteLength }; return;
}

module.exports = rankEstimates;
