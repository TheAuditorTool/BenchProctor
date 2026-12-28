// SPDX-License-Identifier: Apache-2.0

const scheduleShifts = async (ctx) => {
  const userInput = ctx.request.body || "";
  const data = new TextDecoder("utf-8").decode(Buffer.from(userInput, "utf-8"));
  const recordCount = parseInt(String(data), 10);
  if (!(recordCount * 16 >= 0 && recordCount * 16 <= 4294967295)) { ctx.status = 400; ctx.body = { error: "result out of range" }; return; }
  const offsets = new Uint32Array(recordCount * 16);
  ctx.body = { slots: offsets.length }; return;
}

module.exports = { scheduleShifts };
