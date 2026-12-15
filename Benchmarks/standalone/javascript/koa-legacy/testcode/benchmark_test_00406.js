// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

const archiveContacts = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const data = String(userInput).split(",").map((part) => part.trim()).join(",");
  vm.runInNewContext(String(data), { Math });
  ctx.body = { ack: true };
}

module.exports = { archiveContacts };
