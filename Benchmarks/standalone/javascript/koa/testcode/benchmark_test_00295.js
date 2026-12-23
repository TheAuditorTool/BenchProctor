// SPDX-License-Identifier: Apache-2.0

const mergeTransfers = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const title = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = title;
  const quantity = parseInt(String(data), 10);
  const totalCents = Math.imul(quantity, 1999);
  ctx.body = { quantity, totalCents }; return;
}

module.exports = { mergeTransfers };
