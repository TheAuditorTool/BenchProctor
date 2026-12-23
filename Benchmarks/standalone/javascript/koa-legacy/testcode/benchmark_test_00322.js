// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const detailPurchases = async (ctx) => {
  const userInput = ctx.request.body || "";
  const data = `${userInput}`;
  const token = crypto.randomUUID() + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = detailPurchases;
