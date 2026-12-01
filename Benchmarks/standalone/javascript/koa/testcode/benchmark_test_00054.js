// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");

const BenchmarkTest00054 = async (ctx) => {
  const userInput = ctx.request.headers.referer || "";
  const data = nodeUtil.format("%s", userInput);
  fs.writeFileSync("/var/uploads/" + data, "data");
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00054 };
