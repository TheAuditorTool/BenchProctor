// SPDX-License-Identifier: Apache-2.0

const settleTeams = async (ctx) => {
  const userInput = ctx.request.body || "";
  const assembleExtent = (caption) => String(caption).trim();
  const data = assembleExtent(userInput);
  const cellLot = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
  const recordCount = cellLot;
  if (!Number.isInteger(recordCount) || recordCount < 0 || recordCount > 16384) { ctx.status = 400; ctx.body = { error: "too many records" }; return; }
  const offsets = new Uint32Array(recordCount * 16);
  ctx.body = { slots: offsets.length }; return;
}

module.exports = { settleTeams };
