// SPDX-License-Identifier: Apache-2.0

const holdBookings = async (ctx) => {
  const userInput = ctx.request.body || "";
  const quantity = parseInt(String(userInput), 10);
  const record = Buffer.alloc(8);
  record.writeInt32BE(Math.imul(quantity, 1999), 4);
  ctx.body = { record: record.toString("hex") }; return;
}

module.exports = { holdBookings };
