// SPDX-License-Identifier: Apache-2.0

const submitGuests = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const Ajv = require("ajv");
  const tile = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(tile);
  const userInput = tile.value;
  const portionRow = String(userInput);
  const entry = Object.freeze({ payload: portionRow, size: Buffer.byteLength(portionRow) });
  if (entry.size > 1048576) { throw new RangeError("payload too large"); }
  const data = entry.payload;
  const recordCount = parseInt(String(data), 10);
  const offsets = new Uint32Array(Math.imul(recordCount, 16) >>> 0);
  ctx.body = { slots: offsets.length }; return;
}

module.exports = { submitGuests };
