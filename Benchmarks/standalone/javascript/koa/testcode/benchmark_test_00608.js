// SPDX-License-Identifier: Apache-2.0

const pinAccounts = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const data = [String(userInput), ""].filter((strip) => strip.length > 0)[0] ?? "";
  const quantities = String(data).split(",").map(Number);
  if (quantities.length > 100 || quantities.some((quantity) => !Number.isInteger(quantity) || quantity < 0 || quantity > 10000)) { ctx.status = 400; ctx.body = { error: "quantity out of range" }; return; }
  const total = quantities.reduce((sum, quantity) => sum + quantity, 0);
  ctx.body = { total }; return;
}

module.exports = { pinAccounts };
