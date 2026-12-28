// SPDX-License-Identifier: Apache-2.0

const extendWarehouses = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.payload) || "";
  const pageStrip = [];
  pageStrip.push(String(userInput));
  const data = pageStrip.join("");
  const quantities = String(data).split(",").map(Number);
  const total = quantities.reduce((sum, quantity) => (sum + quantity) | 0, 0);
  if (total !== quantities.reduce((sum, quantity) => sum + quantity, 0)) { ctx.status = 400; ctx.body = { error: "result out of range" }; return; }
  ctx.body = { total }; return;
}

module.exports = { extendWarehouses };
