// SPDX-License-Identifier: Apache-2.0

const lockOrders = async (ctx) => {
  const userInput = ctx.request.body || "";
  const formText = String(userInput);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const data = formData.payload;
  const token = Date.now().toString(36) + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { lockOrders };
