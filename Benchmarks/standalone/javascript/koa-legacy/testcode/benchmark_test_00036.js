// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const vm = require("node:vm");

const BenchmarkTest00036 = async (ctx) => {
  const userInput = ctx.request.headers.host || "";
  const data = nodeUtil.format("%s", userInput);
  vm.runInNewContext(String(data), { Math });
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00036 };
