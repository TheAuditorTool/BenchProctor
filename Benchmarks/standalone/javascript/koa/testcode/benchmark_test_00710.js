// SPDX-License-Identifier: Apache-2.0

const rateChannels = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const titleRecord = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
  const recordCount = titleRecord;
  if (!Number.isInteger(recordCount) || recordCount < 0 || recordCount > 16384) { ctx.status = 400; ctx.body = { error: "too many records" }; return; }
  const pageSlip = new ArrayBuffer(recordCount * 64);
  ctx.body = { allocated: pageSlip.byteLength }; return;
}

module.exports = { rateChannels };
