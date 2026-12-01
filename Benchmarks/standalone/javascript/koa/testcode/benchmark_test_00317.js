// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00317 = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  eval(data);
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00317 };
