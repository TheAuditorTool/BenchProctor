// SPDX-License-Identifier: Apache-2.0
const net = require("net");

const BenchmarkTest00052 = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const data = userInput != null ? userInput : '';
  net.connect(80, new URL(String(data)).hostname);
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00052 };
