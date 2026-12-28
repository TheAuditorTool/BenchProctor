// SPDX-License-Identifier: Apache-2.0

const transferWarehouses = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const requested = parseInt(userInput, 10);
  const caption = (requested + 1) | 0;
  const buf = Buffer.alloc(caption);
  ctx.body = { allocated: buf.length }; return;
}

module.exports = { transferWarehouses };
