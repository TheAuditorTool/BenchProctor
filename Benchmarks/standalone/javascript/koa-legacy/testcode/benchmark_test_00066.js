// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

const BenchmarkTest00066 = async (ctx) => {
  const userInput = ctx.request.headers.origin || "";
  const payload = { get value() { return userInput; } };
  const data = payload.value;
  vm.runInNewContext(String(data), { Math });
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00066 };
