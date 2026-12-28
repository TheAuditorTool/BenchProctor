// SPDX-License-Identifier: Apache-2.0

const reserveCarts = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const recordCount = parseInt(String(data), 10);
  const page = new ArrayBuffer((recordCount * 64) >>> 0);
  ctx.body = { allocated: page.byteLength }; return;
}

module.exports = { reserveCarts };
