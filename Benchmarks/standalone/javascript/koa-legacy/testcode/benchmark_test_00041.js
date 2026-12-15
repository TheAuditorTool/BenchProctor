// SPDX-License-Identifier: Apache-2.0

const settleReviews = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  const quantities = String(data).split(",").map(Number);
  const total = quantities.reduce((sum, quantity) => sum + quantity, 0);
  if (!(total >= -2147483648 && total <= 2147483647)) { ctx.status = 400; ctx.body = { error: "result out of range" }; return; }
  ctx.body = { total }; return;
}

module.exports = settleReviews;
