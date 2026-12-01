// SPDX-License-Identifier: Apache-2.0
const http = require("http");

const BenchmarkTest00038 = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  http.get(data);
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00038 };
