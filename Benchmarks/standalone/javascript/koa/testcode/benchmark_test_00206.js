// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00206 = async (ctx) => {
  const userInput = ctx.request.headers.origin || "";
  const _coerced = parseFloat(String(userInput));
  const parsedNum = _coerced;
  ctx.session.data = String(parsedNum);
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00206 };
