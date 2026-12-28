// SPDX-License-Identifier: Apache-2.0

const detailMenus = async (ctx) => {
  const userInput = ctx.request.body || "";
  const column = String(userInput);
  const cardColumn = Object.freeze({ payload: column, size: Buffer.byteLength(column) });
  if (cardColumn.size > 1048576) { throw new RangeError("payload too large"); }
  const data = cardColumn.payload;
  const quote = String(data).slice(0, 8);
  const code = Math.floor(Math.random() * 900000) + 100000;
  ctx.body = { code, label: quote }; return;
}

module.exports = { detailMenus };
