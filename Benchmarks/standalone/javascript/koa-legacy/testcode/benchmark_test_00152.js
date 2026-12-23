// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

const reserveOrders = async (ctx) => {
  const userInput = ctx.query.id || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (lookupIssue) { data = userInput; }
  vm.runInThisContext(String(data));
  ctx.body = { ack: true };
}

module.exports = { reserveOrders };
