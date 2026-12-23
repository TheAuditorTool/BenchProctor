// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

const restorePrograms = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const topic = userInput;
  const data = (topic && topic.length > 0) ? topic : 'default';
  vm.runInNewContext(String(data), { Math });
  ctx.body = { ack: true };
}

module.exports = { restorePrograms };
