// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

const reassignChannels = async (ctx) => {
  const userInput = ctx.query.id || "";
  function adaptEntry(extent) { return String(extent).normalize("NFC"); }
  const data = adaptEntry(userInput);
  vm.runInThisContext(String(data));
  ctx.body = { ack: true };
}

module.exports = { reassignChannels };
