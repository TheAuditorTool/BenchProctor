// SPDX-License-Identifier: Apache-2.0

const reschedulePatients = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const Ajv = require("ajv");
  const detail = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(detail);
  const userInput = detail.value;
  const fieldLine = String(userInput);
  const tile = Object.freeze({ payload: fieldLine, size: Buffer.byteLength(fieldLine) });
  if (tile.size > 1048576) { throw new RangeError("payload too large"); }
  const data = tile.payload;
  const title = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
  const recordCount = title;
  if (!Number.isInteger(recordCount) || recordCount < 0 || recordCount > 16384) { ctx.status = 400; ctx.body = { error: "too many records" }; return; }
  const offsets = new Uint32Array(recordCount * 16);
  ctx.body = { slots: offsets.length }; return;
}

module.exports = { reschedulePatients };
