// SPDX-License-Identifier: Apache-2.0

const reopenWorkorders = async (ctx) => {
  const userInput = ctx.request.body || "";
  const data = userInput != null ? userInput : '';
  const quantity = parseInt(String(data), 10);
  const record = Buffer.alloc(8);
  record.writeInt32BE(Math.imul(quantity, 1999), 4);
  ctx.body = { record: record.toString("hex") }; return;
}

module.exports = reopenWorkorders;
