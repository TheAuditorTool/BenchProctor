// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const nodeUtil = require("util");

const BenchmarkTest00193 = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const data = nodeUtil.format("%s", userInput);
  http.get(data);
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00193 };
