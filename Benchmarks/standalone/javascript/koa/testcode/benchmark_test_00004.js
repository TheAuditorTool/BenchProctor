// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00004 = async (ctx) => {
  const userInput = ctx.request.body || "";
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  new Function("return (" + String(data) + ");")();
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00004 };
