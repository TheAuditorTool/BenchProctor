// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

const BenchmarkTest00268 = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  const data = String(userInput).slice(0, 200);
  vm.runInNewContext(String(data), { Math });
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00268 };
