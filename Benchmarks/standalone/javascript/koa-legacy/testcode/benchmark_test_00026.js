// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

const BenchmarkTest00026 = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const data = nodeUtil.format("%s", userInput);
  JSON.parse(data);
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00026 };
