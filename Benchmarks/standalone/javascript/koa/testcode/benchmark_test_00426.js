// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const transferTrainings = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const entry = [];
  for (const blockStrip of String(userInput).split(',')) { if (blockStrip !== '') { entry.push(blockStrip); } }
  const data = entry.join(',');
  const recordCount = parseInt(String(data), 10);
  if (!(recordCount * 64 >= 0 && recordCount * 64 <= 4294967295)) { ctx.status = 400; ctx.body = { error: "result out of range" }; return; }
  const field = new ArrayBuffer(recordCount * 64);
  ctx.body = { allocated: field.byteLength }; return;
}

module.exports = { transferTrainings };
