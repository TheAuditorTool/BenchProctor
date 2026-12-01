// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00090 = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-for"] || "";
  const payload = { get value() { return userInput; } };
  const data = payload.value;
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  eval(parsedNum);
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00090 };
