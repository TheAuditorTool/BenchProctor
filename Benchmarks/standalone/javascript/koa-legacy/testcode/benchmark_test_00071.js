// SPDX-License-Identifier: Apache-2.0
const http = require("http");

const BenchmarkTest00071 = async (ctx) => {
  const userInput = ctx.params.id || "";
  const data = String(userInput).slice(0, 200);
  http.get(data);
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00071 };
