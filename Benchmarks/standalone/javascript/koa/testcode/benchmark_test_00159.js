// SPDX-License-Identifier: Apache-2.0

const reassignInstallments = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const quantities = String(userInput).split(",").map(Number);
  const total = quantities.reduce((sum, quantity) => sum + quantity, 0);
  if (!(total >= -2147483648 && total <= 2147483647)) { ctx.status = 400; ctx.body = { error: "result out of range" }; return; }
  ctx.body = { total }; return;
}

module.exports = { reassignInstallments };
