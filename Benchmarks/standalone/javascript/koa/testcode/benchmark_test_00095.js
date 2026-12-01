// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

const BenchmarkTest00095 = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  const [data] = String(userInput).split(',');
  vm.runInNewContext(String(data), { Math });
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00095 };
