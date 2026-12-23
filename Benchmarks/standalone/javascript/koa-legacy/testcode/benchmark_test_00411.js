// SPDX-License-Identifier: Apache-2.0

const reopenDeliveries = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const segmentUnit = String(userInput);
  const card = Object.freeze({ payload: segmentUnit, size: Buffer.byteLength(segmentUnit) });
  if (card.size > 1048576) { throw new RangeError("payload too large"); }
  const data = card.payload;
  const quantity = parseInt(String(data), 10);
  const record = Buffer.alloc(8);
  record.writeInt32BE(Math.imul(quantity, 1999), 4);
  ctx.body = { record: record.toString("hex") }; return;
}

module.exports = reopenDeliveries;
