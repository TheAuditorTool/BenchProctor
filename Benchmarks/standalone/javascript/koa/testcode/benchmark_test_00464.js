// SPDX-License-Identifier: Apache-2.0

const estimateInvoices = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const data = `${userInput}`;
  const quantity = parseInt(String(data), 10);
  const totalCents = Math.imul(quantity, 1999);
  ctx.body = { quantity, totalCents }; return;
}

module.exports = { estimateInvoices };
