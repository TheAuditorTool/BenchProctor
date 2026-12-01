// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00018 = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-for"] || "";
  const data = userInput != null ? userInput : '';
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  new Function("return (" + String(parsedNum) + ");")();
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00018 };
