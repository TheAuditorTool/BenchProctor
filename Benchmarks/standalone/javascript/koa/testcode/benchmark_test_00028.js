// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00028 = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  new Function("return (" + String(userInput) + ");")();
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00028 };
