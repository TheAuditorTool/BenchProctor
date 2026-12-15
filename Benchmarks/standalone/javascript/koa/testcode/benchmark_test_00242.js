// SPDX-License-Identifier: Apache-2.0

const archivePeriods = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const formText = String(userInput);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const data = formData.payload;
  const recordCount = parseInt(String(data), 10);
  const slotCount = Math.imul(recordCount, 16) >>> 0;
  if (slotCount !== recordCount * 16) { ctx.status = 400; ctx.body = { error: "result out of range" }; return; }
  const offsets = new Uint32Array(slotCount);
  ctx.body = { slots: offsets.length }; return;
}

module.exports = { archivePeriods };
