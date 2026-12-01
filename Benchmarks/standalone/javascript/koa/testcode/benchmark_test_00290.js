// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

const BenchmarkTest00290 = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  const payload = { get value() { return userInput; } };
  const data = payload.value;
  const processed = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  vm.runInNewContext(String(processed), { Math });
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00290 };
