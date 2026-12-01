// SPDX-License-Identifier: Apache-2.0
const net = require("net");

const BenchmarkTest00331 = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  net.connect(80, new URL(String(userInput)).hostname);
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00331 };
