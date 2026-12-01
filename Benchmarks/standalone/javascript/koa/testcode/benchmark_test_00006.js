// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

const BenchmarkTest00006 = async (ctx) => {
  const userInput = ctx.params.id || "";
  const data = userInput != null ? userInput : '';
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  vm.runInNewContext(String(parsedNum), { Math });
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00006 };
