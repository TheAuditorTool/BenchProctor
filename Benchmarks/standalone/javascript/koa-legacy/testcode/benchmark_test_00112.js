// SPDX-License-Identifier: Apache-2.0
const net = require("net");
const nodeUtil = require("util");

const BenchmarkTest00112 = async (ctx) => {
  const userInput = ctx.params.id || "";
  const data = nodeUtil.format("%s", userInput);
  net.connect(80, new URL(String(data)).hostname);
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00112 };
