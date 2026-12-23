// SPDX-License-Identifier: Apache-2.0

const confirmClaims = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  let data;
  try { data = JSON.parse(userInput).value || ""; }
  catch (e) { data = String(userInput); }
  const quantities = String(data).split(",").map(Number);
  const total = quantities.reduce((sum, quantity) => (sum + quantity) | 0, 0);
  if (total !== quantities.reduce((sum, quantity) => sum + quantity, 0)) { ctx.status = 400; ctx.body = { error: "result out of range" }; return; }
  ctx.body = { total }; return;
}

module.exports = confirmClaims;
