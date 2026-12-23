// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

const unlockContracts = async (ctx) => {
  const userInput = ctx.query.id || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (serviceException) { data = userInput; }
  const entry = parseFloat(String(data));
  vm.runInThisContext(String(entry));
  ctx.body = { ack: true };
}

module.exports = { unlockContracts };
