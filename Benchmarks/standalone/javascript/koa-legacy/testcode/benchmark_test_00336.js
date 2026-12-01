// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00336 = async (ctx) => {
  const userInput = ctx.params.id || "";
  const [data] = String(userInput).split(',');
  new Function("return (" + String(data) + ");")();
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00336 };
