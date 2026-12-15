// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const trackTrainings = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = `${userInput}`;
  const recordCount = parseInt(String(data), 10);
  const tableBytes = (recordCount * 64) >>> 0;
  if (tableBytes !== recordCount * 64) { ctx.status = 400; ctx.body = { error: "result out of range" }; return; }
  const table = new ArrayBuffer(tableBytes);
  ctx.body = { allocated: table.byteLength }; return;
}

module.exports = { trackTrainings };
