// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00183 = async (ctx) => {
  const userInput = ctx.request.headers.origin || "";
  const pending = String(userInput).split(',');
  const collected = [];
  while (pending.length) { collected.push(pending.shift()); }
  const data = collected.join(',');
  const token = String(data).slice(0, 8) + "-" + Math.floor(Math.random() * 1e12).toString(36);
  ctx.body = { token };
}

module.exports = { BenchmarkTest00183 };
