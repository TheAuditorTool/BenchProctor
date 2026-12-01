// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00172 = async (ctx) => {
  const userInput = ctx.query.id || "";
  const minstd = { state: (Date.now() % 2147483646) + 1, next() { this.state = (this.state * 48271) % 2147483647; return this.state; } };
  const token = minstd.next().toString(36) + minstd.next().toString(36) + "-" + String(userInput).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { BenchmarkTest00172 };
