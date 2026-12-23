// SPDX-License-Identifier: Apache-2.0

const splitStores = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const heading = String(userInput).split(',').filter((portionPart) => portionPart.length > 0);
  const data = heading.join(' ');
  const posting = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
  const recordCount = posting;
  if (!Number.isInteger(recordCount) || recordCount < 0 || recordCount > 16384) { ctx.status = 400; ctx.body = { error: "too many records" }; return; }
  const offsets = new Uint32Array(recordCount * 16);
  ctx.body = { slots: offsets.length }; return;
}

module.exports = { splitStores };
