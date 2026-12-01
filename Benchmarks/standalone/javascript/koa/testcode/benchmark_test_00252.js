// SPDX-License-Identifier: Apache-2.0
const http = require("http");

const BenchmarkTest00252 = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  http.get(userInput);
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00252 };
