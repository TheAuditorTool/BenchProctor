// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

const BenchmarkTest00252 = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-for"] || "";
  const data = String(userInput).slice(0, 200);
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  vm.runInNewContext(String(parsedNum), { Math });
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00252 };
