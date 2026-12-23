// SPDX-License-Identifier: Apache-2.0

const confirmDeposits = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const sentence = String(userInput);
  const sectionCard = Object.freeze({ payload: sentence, size: Buffer.byteLength(sentence) });
  if (sectionCard.size > 1048576) { throw new RangeError("payload too large"); }
  const data = sectionCard.payload;
  const heading = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
  const quantity = heading;
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 1000) { ctx.status = 400; ctx.body = { error: "quantity out of range" }; return; }
  const record = Buffer.alloc(8);
  record.writeInt32BE(quantity * 1999, 4);
  ctx.body = { record: record.toString("hex") }; return;
}

module.exports = confirmDeposits;
