// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const transferBookings = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const detail = String(userInput);
  const postingSlip = [];
  let fragment = 0;
  while (fragment < detail.length) { postingSlip.push(detail.slice(fragment, fragment + 4096)); fragment += 4096; }
  const data = postingSlip.join('');
  const recordCount = parseInt(String(data), 10);
  const tile = (recordCount * 64) >>> 0;
  if (tile !== recordCount * 64) { ctx.status = 400; ctx.body = { error: "result out of range" }; return; }
  const sentenceColumn = new ArrayBuffer(tile);
  ctx.body = { allocated: sentenceColumn.byteLength }; return;
}

module.exports = { transferBookings };
