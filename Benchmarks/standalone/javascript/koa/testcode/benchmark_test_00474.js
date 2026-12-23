// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const settleStores = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = `${userInput}`;
  const recordCount = parseInt(String(data), 10);
  if (!(recordCount * 64 >= 0 && recordCount * 64 <= 4294967295)) { ctx.status = 400; ctx.body = { error: "result out of range" }; return; }
  const entry = new ArrayBuffer(recordCount * 64);
  ctx.body = { allocated: entry.byteLength }; return;
}

module.exports = { settleStores };
